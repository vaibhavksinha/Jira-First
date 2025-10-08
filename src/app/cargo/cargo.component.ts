import { Component, OnInit } from '@angular/core';
import { CargoService, Cargo } from '../cargo.service';

@Component({
  selector: 'app-cargo',
  templateUrl: './cargo.component.html',
  styleUrls: ['/cargo.component.css'],
})
export class CargoComponent implements OnInit {
  cargos: Cargo[] = [];

  constructor(private cargoService: CargoService) {}

  ngOnInit(): void {
    this.loadCargo();
  }

  loadCargo() {
    this.cargoService.getAllCargo().subscribe((data: Cargo[]) => this.cargos = data);
  }

  deleteCargo(id: number) {
    this.cargoService.deleteCargo(id).subscribe(() => this.loadCargo());
  }

  editCargo(cargo: Cargo) {
    this.cargoService.updateCargo(cargo).subscribe(() => this.loadCargo());  
  }
}