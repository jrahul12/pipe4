import { Component } from '@angular/core';
import { Iplayer, playerData } from './model/data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'pipe2 Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi magnam dolore, sed quod iure odit fugit soluta asperiores qui omnis cum, nostrum nihil nam accusamus, minus velit. Ad, natus deleniti!';
  num = 23456789
  SearchPlayers: string = '';
  SerchedValue: string = 'name';

  playerArr: Iplayer[] = playerData
}
