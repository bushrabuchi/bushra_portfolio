import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
interface Skill {
  name: string;
}
interface SkillGroup {
  title: string;
  caption: string;
  skills: Skill[];
}
@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  groups: SkillGroup[] = [
    {
      title: 'Professional Frontend Development',
      caption: 'Frameworks, UI engineering & application architecture',
      skills: [
        { name: 'Angular' },
        { name: 'TypeScript' },
        { name: 'JavaScript (ES6+)' },
        { name: 'Angular Material' },
        { name: 'Reactive Forms' },
        { name: 'Signals' },
        { name: 'RxJS Observables' },
        { name: 'HttpClient' },
        { name: 'Lazy Loading' },
        { name: 'React' },
        { name: 'Next.js' },
        { name: 'Redux Toolkit' },
        { name: 'React Query' },
        { name: 'MUI' },
        { name: 'HTML5' },
        { name: 'CSS3' },
        { name: 'SCSS' },
        { name: 'Tailwind CSS' },
        { name: 'Responsive & Accessible UI' },
      ],
    },
    {
      title: 'Mobile App Development',
      caption: 'Cross-platform application skills',
      skills: [
        { name: 'React Native' },
        { name: 'Expo' },
        { name: 'Reusable Mobile UI Components' },
        { name: 'Navigation' },
        { name: 'REST API Integration' },
        { name: 'Form Handling' },
        { name: 'Mobile BI Interfaces' },
      ],
    },
    {
      title: 'Backend & Data',
      caption: 'APIs, databases & pipelines',
      skills: [
        { name: 'Python' },
        { name: 'Flask' },
        { name: 'FastAPI' },
        { name: 'Node.js' },
        { name: 'Express' },
        { name: 'REST APIs' },
        { name: 'PostgreSQL' },
        { name: 'MySQL' },
        { name: 'SQL Validation' },
        { name: 'ETL Pipelines' },
        { name: 'MLflow' },
      ],
    },
    {
      title: 'Quality & Delivery',
      caption: 'Testing & collaboration',
      skills: [
        { name: 'Angular Component Testing' },
        { name: 'Vitest' },
        { name: 'Playwright' },
        { name: 'Manual & Regression Testing' },
        { name: 'API Testing' },
        { name: 'Postman' },
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'npm' },
        { name: 'JIRA' },
        { name: 'Agile' },
        { name: 'Figma' },
        { name: 'GitHub Pages' },
      ],
    },
  ];
}
