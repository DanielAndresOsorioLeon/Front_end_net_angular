import { Component, inject } from '@angular/core';
import { NpsService } from '../nps.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vote',
  templateUrl: './vote.component.html',
})
export class VoteComponent {

  npsService = inject(NpsService);

  value = 10;
  comment = '';

  send() {
    this.npsService.submit({ score: this.value, comment: this.comment })
      .subscribe(() => alert('Gracias por tu respuesta'));
  }
}
