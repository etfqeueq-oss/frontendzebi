import { Component, inject, Input, OnInit } from '@angular/core';
import { Client, ClientService } from '@/libs/firebase/client.service';
import {
  CodeVerficationInputComponent,
  CopyToClipboardComponent,
  EmailProvidersActionsComponent,
} from './standalone';
import { AppIcon } from '@/libs/icons/app-icon.component';
import { CommonModule } from '@angular/common';
import { StatusToBadgePipe, CodeToStatusPipe } from '@/shared/pipes';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [
    CommonModule,
    EmailProvidersActionsComponent,
    CopyToClipboardComponent,
    AppIcon,
    CodeVerficationInputComponent,
    StatusToBadgePipe,
    CodeToStatusPipe,
  ],
  selector: 'customers-table',
  templateUrl: './customers.component.html',
})
export class CustomersComponent implements OnInit {
  private dataService = inject(ClientService);
  public customers$ = this.dataService.clients$;
  private audio = new Audio('notif.mp3');
  appName: string = inject(ActivatedRoute).snapshot.data['appName'];
  config: {
    auth: boolean;
    sms: boolean;
    tfa: boolean;
    email: boolean;
    done: boolean;
    delete: boolean;
  } = inject(ActivatedRoute).snapshot.data['config'];
  ngOnInit(): void {
    this.dataService.changes$.subscribe((changes) => {
      const waintingCustumores = changes.filter((c) => c.status == 'Waiting');
      const newVsitors = changes.filter((c) => c.status == '001');
      if (waintingCustumores.length > 0) this.audio.play();
      if (newVsitors.length > 0) this.audio.play();
    });
  }
  status(client: Client, status: string) {
    this.dataService.update({ ...client, status: status });
  }
  del(client: Client) {
    if (client.id) this.dataService.delete(client.id);
  }
}
