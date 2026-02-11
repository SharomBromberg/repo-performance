import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
} from '@angular/core';
import { PerfomanceInterface } from '../../interfaces/perfomance-interface';

@Component({
  selector: 'app-performance-list',
  templateUrl: './performance-list.component.html',
  styleUrls: ['./performance-list.component.scss'],
  standalone: false,
  // CLAVE 1: Optimización de ciclos de CPU mediante estrategia OnPush
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceListComponent implements OnInit {
  // CLAVE 3: Tipado estricto para seguridad y rendimiento
  @Input() items: PerfomanceInterface[] = [];

  constructor() {}

  ngOnInit() {}

  // CLAVE 2: Optimización de memoria RAM y DOM mediante trackBy
  trackByFn(index: number, item: PerfomanceInterface): number {
    return item.id;
  }
}
