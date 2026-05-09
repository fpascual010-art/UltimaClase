import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-alta-empleados',
  templateUrl: './alta-empleados.page.html',
  styleUrls: ['./alta-empleados.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class AltaEmpleadosPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
