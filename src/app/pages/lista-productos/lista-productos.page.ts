import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonAvatar, IonButton, IonIcon } from '@ionic/angular/standalone';
import { Producto } from 'src/app/interface/producto';
import { Northwind } from 'src/app/services/northwind';
import { IonItem, IonLabel, IonList } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic } from 'ionicons/icons';
import { createOutline,trashOutline } from 'ionicons/icons';



@Component({
  selector: 'app-lista-productos',
  templateUrl: './lista-productos.page.html',
  styleUrls: ['./lista-productos.page.scss'],
  standalone: true,
  imports: [
    IonIcon, IonButton, IonAvatar, IonContent, 
    IonHeader, IonTitle, IonToolbar, 
    CommonModule, FormsModule,IonItem,
    IonLabel,IonList
  ]
})
export class ListaProductosPage implements OnInit {

  productos : Producto[] = [];

  constructor(private northwind: Northwind) { 
    addIcons({ logoIonic, createOutline, trashOutline });
  }

  ngOnInit() {
    this.loadProductos();
  }
  loadProductos() {
    this.northwind.getProductos().subscribe(
      (productos: Producto[]) => {
        this.productos = productos;
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );
  }


  deleteProducto(producto: Producto) {
    this.northwind.delProducto(producto.id).subscribe(
      () => {
        this.loadProductos();
      },
      (error) => {
        console.error('Error deleting product:', error);
      }
    );
  }

}
