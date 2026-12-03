import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonCol, IonGrid, IonIcon, IonInput, IonRow, IonToast } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  addOutline,
  checkmarkOutline,
  closeOutline,
  createOutline,
  saveOutline,
  trashOutline,
} from 'ionicons/icons';
import { Iva } from '../../model/interface/iva';
import { IvaService } from '../../services/iva_service/iva-service';

@Component({
  selector: 'app-iva-manteniment',
  templateUrl: './iva-manteniment.component.html',
  styleUrls: ['./iva-manteniment.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonCol,
    IonGrid,
    IonIcon,
    IonInput,
    IonRow,
    IonToast,
  ],
  standalone: true,
})
export class IvaMantenimentComponent implements OnInit {
  onClickIvaRow(item: Iva) {
    console.log(item);
    this.selectedIva.set(item);
  }

  ives = signal<Iva[]>([]);
  serviceIva = inject(IvaService);
  selectedIva = signal<Iva | null>(null);
  showEditDeleteActions = signal(true);
  showAcceptCancelActions = signal(true);
  avisoOpen = signal(false);
  avisoMessage = signal('');
  avisoColor = signal<'warning' | 'danger' | 'success'>('warning');

  mostrarAviso(message: string, color: 'warning' | 'danger' | 'success' = 'warning') {
    this.avisoMessage.set(message);
    this.avisoColor.set(color);
    this.avisoOpen.set(true);
  }

  tancarAviso() {
    this.avisoOpen.set(false);
  }

  constructor() {
    addIcons({ addOutline, checkmarkOutline, closeOutline, createOutline, trashOutline,saveOutline });
  }

  ngOnInit() {
    this.serviceIva.getIves().subscribe({
      next: (data) => {
        if (data.length > 0) {
          this.selectedIva.set(data[0]);
          this.ives.set(data);
        } else {
          this.selectedIva.set(null);
          this.ives.set([]);
        }
      },
      error: (error: unknown) => {
        const message =
          error instanceof Error && error.message
            ? error.message
            : 'No s’han pogut carregar els tipus d’IVA.';
        this.mostrarAviso(message, 'danger');
      },
    });
  }
}
