import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChatDemo } from '../chat-demo';
import { CHANNEL_DEMO, GUIDES, MESHCORE_URL } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChatDemo, Icon, RouterLink],
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly meshcore = MESHCORE_URL;
  protected readonly guides = GUIDES;
  protected readonly channel = CHANNEL_DEMO;

  protected readonly paths = [
    {
      link: '/alerts',
      icon: 'weather',
      kicker: 'What gets posted',
      title: 'The alerts',
      body: 'What a post looks like, which counties, a filter by severity or event, a weekly test, and Public or a test channel.',
    },
    {
      link: '/commands',
      icon: 'chat',
      kicker: 'By direct message',
      title: 'Commands',
      body: 'wx, the weather and forecast for anyone, and alert, testalert, advert, status and help for admins, by direct message.',
    },
    {
      link: '/security',
      icon: 'shield',
      kicker: 'Built for a shared channel',
      title: 'Security',
      body: 'Admins chosen only on the node, silence to everyone else, limits on how often, and records that keep no words.',
    },
    {
      link: '/setup',
      icon: 'terminal',
      kicker: 'Run your own node',
      title: 'Set up a node',
      body: 'A Linux computer and a MeshCore radio on USB. One command installs it, and another checks it.',
    },
    {
      link: '/abi',
      icon: 'radio',
      kicker: 'In use in Abilene, Texas',
      title: 'The Abilene node',
      body: 'abi-contingency on the Abilene mesh: how to reach it, the alerts it posts for the Big Country, the weather by message, and check-ins.',
    },
  ];
}
