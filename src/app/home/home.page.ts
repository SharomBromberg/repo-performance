import { Component } from '@angular/core';
import { PerfomanceInterface } from '../interfaces/perfomance-interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  public performanceData: PerfomanceInterface[] = [];
  constructor() {}
  ngOnInit() {
    this.generateLoad(2000);
  }
  generateLoad(count: number) {
    const newData: PerfomanceInterface[] = [];
    for (let i = 1; i <= count; i++) {
      //Este for significa: let i = 1, es para iniciar el contador en 1,
      //i <= count, es para que el ciclo se ejecute mientras i sea menor o igual a count,
      //y i++ es para incrementar el contador en 1 en cada iteración del ciclo.

      newData.push({
        id: i,
        name: `Proceso Optimizado ${i}`,
        category: i % 2 === 0 ? 'Infraestructura' : 'Dominio',
      });
    }
    this.performanceData = newData;
  }

  /**
   * Acción del Padre: Solo baraja los datos.
   * La eficiencia de cómo se dibujan depende exclusivamente del Hijo.
   */
  refresh() {
    // Esta función se llama "refresh" y su propósito es actualizar o refrescar los datos de rendimiento.
    this.performanceData = [...this.performanceData].sort(
      //esta linea de codigo crea una nueva copia del arreglo
      // performanceData utilizando el operador de propagación (...) y luego lo ordena utilizando el método sort().
      //el metodo sort() recibe una función de comparación que en este caso es una
      // función flecha que devuelve un valor aleatorio entre -0.5 y 0.5.
      () => Math.random() - 0.5,
    );
  }
}
