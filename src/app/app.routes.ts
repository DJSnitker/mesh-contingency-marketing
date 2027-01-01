import { Routes } from '@angular/router';
import { AbiPage } from './pages/abi-page';
import { AlertsPage } from './pages/alerts-page';
import { CommandsPage } from './pages/commands-page';
import { ConsolePage } from './pages/console-page';
import { HomePage } from './pages/home-page';
import { SecurityPage } from './pages/security-page';
import { SetupPage } from './pages/setup-page';
import { WallpapersPage } from './pages/wallpapers-page';

// Each page's description is used for the meta and link-preview tags.
export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Mesh Contingency: weather alerts over MeshCore',
    data: {
      description: 'National Weather Service alerts for your counties, posted to MeshCore’s Public channel as they’re issued, and the weather or a Bible verse by direct message, from a small bot on a Linux computer with a MeshCore radio.',
    },
  },
  {
    path: 'abi',
    component: AbiPage,
    title: 'Abilene, Texas: abi-contingency · Mesh Contingency',
    data: {
      description: 'How to connect to abi-contingency, the Mesh Contingency node on the Abilene, Texas MeshCore mesh: weather alerts for the Big Country, the weather and Bible verses by direct message, and check-ins.',
    },
  },
  {
    path: 'alerts',
    component: AlertsPage,
    title: 'Weather alerts · Mesh Contingency',
    data: {
      description: 'What a Mesh Contingency alert looks like on the mesh, and how to choose the counties, filter by severity or event, set the weekly test and pick the channel.',
    },
  },
  {
    path: 'commands',
    component: CommandsPage,
    title: 'Commands · Mesh Contingency',
    data: {
      description: 'The weather, a 5-day forecast and Bible verses for anyone who messages a Mesh Contingency node, and alert, testalert, advert, status, internet, shutdown and help for its admins.',
    },
  },
  {
    path: 'console',
    component: ConsolePage,
    title: 'Console · Mesh Contingency',
    data: {
      description: 'A page on the node’s own computer to run the whole node: send its MeshCore radio’s messages, run its commands, change the radio’s settings, keep team channels, and see check-ins on an offline map.',
    },
  },
  {
    path: 'security',
    component: SecurityPage,
    title: 'Security · Mesh Contingency',
    data: {
      description: 'How a Mesh Contingency node decides who its admins are, limits what everyone else can do, and keeps its records on its own computer.',
    },
  },
  {
    path: 'setup',
    component: SetupPage,
    title: 'Set up a node · Mesh Contingency',
    data: {
      description: 'Put a Mesh Contingency node on your mesh: a Linux computer, a MeshCore radio on USB, and one command that installs it.',
    },
  },
  {
    path: 'wallpapers',
    component: WallpapersPage,
    title: 'Wallpapers · Mesh Contingency',
    data: {
      description: 'Mesh Contingency desktop wallpapers for dual monitors, ultrawides and single screens, free to download.',
    },
  },
  // Pages from before 1.0, kept so old links still land somewhere useful.
  { path: 'people', redirectTo: 'alerts' },
  { path: 'app', redirectTo: '' },
  { path: '**', redirectTo: '' },
];
