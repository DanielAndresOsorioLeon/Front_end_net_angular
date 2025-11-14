import { Component, inject, OnInit } from '@angular/core';
import { NpsService } from '../nps.service';
import { NpsResult } from '../models/nps-result';

@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
})
export class ResultComponent implements OnInit {

  npsService = inject(NpsService);
  result?: NpsResult;

  ngOnInit(): void {
    this.npsService.getResults().subscribe(res => this.result = res);
  }
}
