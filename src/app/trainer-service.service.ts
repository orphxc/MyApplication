import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TrainerServiceService {
  //Defining 
  private registry = signal ([
    { name: 'Ash Ketchum',
      team: ['Pikachu', 'Chrizard'],
      items: ['LightBall', 'Charizardite']
    },
    { name: 'Misty',
      team: ['Starmy', 'Psyduck', 'Gyarados'],
      items: ['Mystic Water', 'None', 'Gyaradosite']
    }//Add 3 more trainers
  ]);
  //Expose signal as read only
  trainers = this.registry.asReadonly();
}
