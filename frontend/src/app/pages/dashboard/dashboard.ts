import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../shared/components/navbar/navbar';

// 1. IMPORTAÇÃO DOS ÍCONES 
import { LucideAngularModule } from 'lucide-angular';

type Status = 'pending' | 'in-progress' | 'done' | 'locked';

interface SetupCard {
  id: number;
  title: string;
  description: string;
  progress: number; 
  status: Status;
  locked: boolean;
  unlockConditionMessage?: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, Navbar, LucideAngularModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {

  cards: SetupCard[] = [
    {
      id: 1,
      title: 'Building Information',
      description: 'Import and configure the building directory (name, floor and contacts).',
      progress: 0,
      status: 'pending',
      locked: false
    },
    {
      id: 2,
      title: 'Occupant Directory',
      description: 'Register the businesses and/or residential units, including contact information and location by floor.',
      progress: 0,
      status: 'locked',
      locked: true
    },
    {
      id: 3,
      title: 'Bookable Amenities',
      description: 'Configure the reservable spaces in the building, define capacities, operating hours, and rates.',
      progress: 0,
      status: 'locked',
      locked: true
    }
  ];

  ngOnInit(){
    this.updateLocks();
  }

  private getFirstCard(): SetupCard | undefined {
    return this.cards.find(c => c.id === 1);
  }

  private clampProgress(value: number){
    const v = Math.round(Number(value));
    return Math.max(0, Math.min(100, v));
  }

  start(card: SetupCard){
    if(card.locked) return;

    // Começou = mínimo 1%
    if(card.progress === 0) card.progress = 1;

    card.status = card.progress >= 100 ? 'done' : 'in-progress';
    this.updateLocks();
  }

  setProgress(card: SetupCard, rawValue: any){
    if(card.locked) return;

    let p = this.clampProgress(rawValue);

    // Se começou, não pode ficar em 0
    if(p > 0 && p < 1) p = 1;

    card.progress = p;

    if(p === 0) card.status = 'pending';
    else if(p >= 100) card.status = 'done';
    else card.status = 'in-progress';

    this.updateLocks();
  }

  complete(card: SetupCard){
    if(card.locked) return;
    this.setProgress(card, 100);
  }

  private updateLocks(){
    const first = this.getFirstCard();
    const firstComplete = (first?.progress ?? 0) >= 100;

    for(const card of this.cards){
      if(card.id === 1) {
        card.locked = false;
        if(card.progress === 0) card.status = 'pending';
        else if(card.progress >= 100) card.status = 'done';
        else card.status = 'in-progress';
        continue;
      }

      card.locked = !firstComplete;

      if(card.locked){
        card.status = 'locked';
      } else {
        if(card.progress === 0) card.status = 'pending';
        else if(card.progress >= 100) card.status = 'done';
        else card.status = 'in-progress';
      }
    }
  }

  // (Opcional) progresso geral
  get totalProgress(){
    const sum = this.cards.reduce((acc,c)=> acc + c.progress, 0);
    return Math.round(sum / this.cards.length);
  }

  get startedCount(){
    return this.cards.filter(c => c.progress > 0).length;
  }

  get inProgressCount(){
    return this.cards.filter(c => c.status === 'in-progress').length;
  }

  get pendingCount(){
    return this.cards.filter(c => c.status === 'pending' || c.status === 'locked').length;
  }
}