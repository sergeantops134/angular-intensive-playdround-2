import { Component } from '@angular/core';
import {
  NgClass,
  NgForOf,
  NgIf,
  NgOptimizedImage,
  NgStyle,
  NgSwitch,
  NgSwitchCase,
  NgTemplateOutlet
} from '@angular/common';
import { RandomlyShow } from '../randomly-show';
import { HandleEvent } from '../handle-event';

@Component({
  selector: 'app-login',
  imports: [
    NgStyle,
    NgClass,
    NgOptimizedImage,
    NgTemplateOutlet,
    NgSwitchCase,
    NgSwitch,
    NgForOf,
    NgIf,
    RandomlyShow,
    HandleEvent
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
    public conditionTrue = true;
    public conditionFalse = false;

    public conditionType = 'type1';

    public errors = [
      {
        message: 'Some error message',
        icon: 'error'
      },
      {
        message: 'Another error message',
        icon: 'warning'
      }
    ];

    public trackByFn(index: number, item: any): any {
      return item.message + item.icon;
    }
}
