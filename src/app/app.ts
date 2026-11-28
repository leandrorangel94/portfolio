import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { ScrollTop } from './layout/scroll-top/scroll-top';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Cta } from './sections/cta/cta';
import { Home } from './sections/home/home';
import { Portfolio } from './sections/portfolio/portfolio';
import { Qualification } from './sections/qualification/qualification';
import { Services } from './sections/services/services';
import { Skills } from './sections/skills/skills';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Home,
    About,
    Skills,
    Qualification,
    Services,
    Portfolio,
    Cta,
    Contact,
    Footer,
    ScrollTop,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
