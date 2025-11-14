import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NpsRoutingModule } from './nps-routing.module';
import { VoteComponent } from './vote/vote.component';
import { ResultComponent } from './result/result.component';
import { AdminComponent } from './admin/admin.component';

@NgModule({
  declarations: [
    VoteComponent,
    ResultComponent,
    AdminComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    NpsRoutingModule,
     DatePipe

  ]
})
export class NpsModule { }
