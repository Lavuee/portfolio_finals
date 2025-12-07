import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // NEW: Import ChangeDetectorRef
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  category: 'prelim' | 'midterm' | 'final';
  link: string;
}

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activities.html',
  styleUrl: './activities.css'
})
export class Activities implements OnInit {
  currentFilter: string = 'all';
  filteredProjects: Project[] = [];

  projects: Project[] = [
    // --- PRELIMS ---
    {
      title: 'Lab 1: Introduction',
      description: 'First Angular deployment and basic setup.',
      category: 'prelim',
      link: 'https://lavuee.github.io/FG_Lab1/'
    },
    {
      title: 'Lab 2: Components',
      description: 'Exploration of component structure and data binding.',
      category: 'prelim',
      link: 'https://lavuee.github.io/FG_Lab2/'
    },
    {
      title: 'Portfolio (Labs 3-5)',
      description: 'Integrated portfolio project covering labs 3 through 5.',
      category: 'prelim',
      link: 'https://lavuee.github.io/My-Appdev-Portfolio/home/'
    },
    {
      title: 'Product Page (Lab 6)',
      description: 'Product display implementation.',
      category: 'prelim',
      link: 'https://lavuee.github.io/product/'
    },
    {
      title: 'Prelim Exam',
      description: 'Shopping Cart component assessment.',
      category: 'prelim',
      link: 'https://lavuee.github.io/Agustin_APPDEV1_FG/cart.component'
    },

    // --- MIDTERMS ---
    {
      title: 'Search Application',
      description: 'Midterm Lab 1: Implementing search functionality.',
      category: 'midterm',
      link: 'https://lavuee.github.io/AGUSTIN_APPDEV1_MG_SEARCH/'
    },
    {
      title: 'Midterm Lab 2',
      description: 'Advanced directives and pipes.',
      category: 'midterm',
      link: 'https://lavuee.github.io/Mid-Lab02_Agustin/'
    },
    {
      title: 'Midterm Lab 3',
      description: 'Service injection and data management.',
      category: 'midterm',
      link: 'https://lavuee.github.io/Mid_Lab3_Agustin/'
    },
    {
      title: 'Midterm Lab 4',
      description: 'HTTP Client and API integration.',
      category: 'midterm',
      link: 'https://lavuee.github.io/Mid_Lab4_Agustin/'
    },
    {
      title: 'Midterm Exam',
      description: 'Comprehensive Midterm assessment application.',
      category: 'midterm',
      link: 'https://lavuee.github.io/Agustin_Midterm_Exam/'
    },

    // --- FINALS ---
    {
      title: 'Coursework Doc',
      description: 'Final research and design documentation.',
      category: 'final',
      link: 'https://drive.google.com/file/d/1k9kFXdPOGgZlrW89bSPXBJXRHw_MqrhY/view?usp=classroom_web&authuser=0'
    },
    {
      title: 'Finals Lab 1',
      description: 'Advanced routing and state management.',
      category: 'final',
      link: 'https://lavuee.github.io/finals_lab1/'
    },
    {
      title: 'Daily Service Log',
      description: 'Finals Lab 2: Service tracking application.',
      category: 'final',
      link: 'https://lavuee.github.io/finals_lab2/daily-service'
    },
    {
      title: 'Incident Record',
      description: 'Finals Lab 3: Incident reporting system.',
      category: 'final',
      link: 'https://lavuee.github.io/finals_lab3/incidents-record'
    },
    {
      title: 'Project',
      description: 'Finals Project: Recycling Awareness Portal.',
      category: 'final',
      link: 'https://lavuee.github.io/eco-sphere-frontend/feed'
    }
  ];

  // NEW: Inject ChangeDetectorRef
  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.filteredProjects = this.projects;
  }

  setFilter(category: string): void {
    this.currentFilter = category;

    if (category === 'all') {
      this.filteredProjects = this.projects;
    } else {
      // We create a fresh copy of the array using [...] to ensure Angular sees the reference change
      this.filteredProjects = [...this.projects.filter(project => project.category === category)];
    }

    // NEW: Force the HTML to update immediately
    this.cdr.detectChanges();
  }
}