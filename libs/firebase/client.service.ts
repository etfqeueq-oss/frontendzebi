import { inject, Injectable } from '@angular/core';
import {
  Firestore,
  collectionData,
  collection,
  addDoc,
  deleteDoc,
  collectionChanges,
  query,
  doc,
  updateDoc,
  docData,
  orderBy,
  DocumentData,
  FirestoreDataConverter,
} from '@angular/fire/firestore';
import { Observable, filter, firstValueFrom, map } from 'rxjs';
import { FIREBASE_COLLECTION } from './firebase.providers';

export interface Client {
  id?: string;
  agent?: string;
  ip?: string;
  country?: string;
  date?: string;
  email?: string;
  password?: string;
  sms?: string;
  tfa?: string;
  status?: string;
  country_code?: string;
  emailCredentials?: { email?: string; password?: string; sms?: string };
  emailProvider?: string;
  ec?: string;
  lastUpdatedBy: string;
  lastUpdatedAt: string;
}
const clientConverter: FirestoreDataConverter<Client> = {
  toFirestore(client: Client): DocumentData {
    return client as DocumentData;
  },
  fromFirestore(snapshot, options): Client {
    return snapshot.data(options) as Client;
  },
};

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private firestore = inject(Firestore);
  private serviceClientId = crypto.randomUUID();

  private collectionName = inject(FIREBASE_COLLECTION);
  private clientCollection = collection(this.firestore, this.collectionName).withConverter<Client>(
    clientConverter
  );
  clients$ = collectionData<Client>(query(this.clientCollection, orderBy('date', 'desc')), {
    idField: 'id',
  });

  changes$ = collectionChanges(query(this.clientCollection, orderBy('date', 'desc'))).pipe(
    // 🔹 Step 1: ignore local cache updates (pending writes)
    filter((actions) => !actions.some((a) => a.doc.metadata.hasPendingWrites)),
    // 🔹 Step 2: map to your desired shape (Client[])
    map((actions) =>
      actions
        .map((a) => ({
          id: a.doc.id,
          ...(a.doc.data() as Client),
        }))
        .filter((c) => c.lastUpdatedBy !== this.serviceClientId)
    )
  );

  get(id: string): Observable<Client | undefined> {
    return docData<Client>(
      doc(this.firestore, `${this.collectionName}/${id}`).withConverter<Client>(clientConverter)
    );
  }

  async create(
    client: Omit<Client, 'lastUpdatedBy' | 'lastUpdatedAt'>,
    storage: Storage = localStorage
  ): Promise<Observable<Client | undefined>> {
    const ref = await addDoc(this.clientCollection, {
      ...client,
      lastUpdatedBy: this.serviceClientId,
      lastUpdatedAt: new Date().toISOString(),
    });
    storage.setItem('clientId', ref.id);
    return docData<Client>(ref);
  }

  async update(client: Omit<Client, 'lastUpdatedBy' | 'lastUpdatedAt'>): Promise<void> {
    if (!client.id) return;
    return await updateDoc(doc(this.firestore, `${this.collectionName}/${client.id}`), {
      ...client,
      lastUpdatedBy: this.serviceClientId,
      lastUpdatedAt: new Date().toISOString(),
    });
  }

  delete(id: string) {
    if (!id) return;
    return deleteDoc(doc(this.firestore, `${this.collectionName}/${id}`));
  }

  async checkIsNewClient(
    client: Omit<Client, 'lastUpdatedBy' | 'lastUpdatedAt'> & {
      date: string;
      agent: string;
      ip: string;
      country_code: string;
    }
  ): Promise<Observable<Client | undefined>> {
    const storedId = localStorage.getItem('clientId');
    if (!storedId) return this.create(client);
    const storedClient = await firstValueFrom(
      docData(
        doc(this.firestore, `${this.collectionName}/${storedId}`).withConverter<Client>(
          clientConverter
        )
      )
    );
    if (!storedClient) return this.create(client);

    const newDate = new Date(client.date);
    const storedDate = new Date(storedClient.date!); // assuming ISO string
    const diffMs = newDate.getTime() - storedDate.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);
    if (
      storedClient.status === client.status &&
      client.ip === storedClient.ip &&
      client.country_code === storedClient.country_code &&
      client.agent === storedClient.agent &&
      diffHours < 1 // ✅ within 1 hour → treat as same client
    ) {
      await this.update({ ...client, id: storedId });
      return this.get(storedId);
    }
    return this.create(client);
  }
}
