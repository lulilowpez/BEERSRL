import { LightningElement, api, track } from 'lwc';

export default class BeerDataTable extends LightningElement {
    // Recibe la lista de cervezas desde Flow/Apex
    @api productos = [];

    // Variable para guardar los seleccionados
    @track seleccionados = [];

    // Columnas de la tabla
    columns = [
        { label: 'Nombre', fieldName: 'Name', type: 'text' },
        { label: 'Precio', fieldName: 'Price', type: 'currency' }
    ];

    // Cuando el usuario selecciona filas en la Data Table
    handleRowSelection(event) {
        this.seleccionados = event.detail.selectedRows;

        // Enviamos la lista de seleccionados al Flow
        const selectedEvent = new CustomEvent('selectedproducts', {
            detail: this.seleccionados
        });
        this.dispatchEvent(selectedEvent);
    }
}
