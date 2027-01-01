import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChatDemo } from '../chat-demo';
import { ADMIN_DEMO, COMMANDS, FORECAST_DEMO, VERSE_DEMO, WIKI_URL, WX_DEMO, WX_PARTS, WX_STORM } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-commands-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChatDemo, Icon, RouterLink],
  template: `
    <header class="page-hero">
      <div class="wrap split">
        <div>
          <p class="kicker">Commands</p>
          <h1>A simple command structure <span>for any role</span></h1>
          <p class="lede">
            The node answers direct messages, sent from the MeshCore app like any other message:
            <a routerLink="/commands" fragment="wx"><code>wx</code></a>,
            <a routerLink="/commands" fragment="forecast"><code>forecast</code></a> and
            <a routerLink="/commands" fragment="verse"><code>verse</code></a> from anyone, and the admin commands from its admins. Anything
            else gets <code>unrecognized user or function</code>.
          </p>
          <div class="cta">
            <a class="btn" [href]="wiki + '/Admin-Commands'" target="_blank" rel="noopener">Admin Commands in the wiki <app-icon name="arrow" /></a>
            <a class="btn btn-ghost" routerLink="/commands" fragment="wx"><app-icon name="weather" /> The weather, by message</a>
          </div>
        </div>
        <app-chat-demo [exchanges]="demo" title="Hilltop Node" />
      </div>
    </header>

    <section id="wx" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">For anyone</p>
          <h2><code>wx</code>: the weather there, by message</h2>
          <p>
            Anyone who messages the node <code>wx</code> and a zipcode (<code>wx 79601</code>) or a county
            (<code>wx Taylor, TX</code>) gets the weather there now and what’s coming, in one message. The
            node does the looking up, so they need no internet of their own.
          </p>
          <p class="fine">
            Anyone the node knows can use it, since it only reads the weather. Their radio needs to be
            among the node’s contacts to get a reply.
          </p>
        </div>
        <app-chat-demo [exchanges]="wx" title="Hilltop Node" subtitle="direct message · anyone" />
      </div>
    </section>

    <section id="wx-reply" class="section">
      <div class="wrap">
        <header class="head">
          <p class="kicker">What a reply holds</p>
          <h2>Alerts first, always</h2>
          <p>
            A reply has up to four parts, in this order. When it doesn’t all fit in one message the forecast
            is left out first, then whole parts after the alerts. With many alerts their end times go, so
            every alert’s name is there.
          </p>
        </header>
        <div class="post-line" aria-label="A wx reply with an alert out, too full for the forecast">
          <code>{{ wxStorm }}</code>
        </div>
        <table class="spec">
          <thead>
            <tr><th scope="col">Part</th><th scope="col">What it is</th></tr>
          </thead>
          <tbody>
            @for (p of wxParts; track p.part) {
              <tr><td>{{ p.part }}</td><td>{{ p.meaning }}</td></tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    <section id="forecast" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">For anyone</p>
          <h2><code>forecast</code>: the next 5 days</h2>
          <p>
            Message the node <code>forecast</code> and a zipcode or a county for the Weather Service’s
            next 5 days: each day’s high and the low that night, the sky, and the chance of rain when
            it’s 20% or more. Most days it all fits in one message.
          </p>
        </div>
        <app-chat-demo [exchanges]="forecast" title="Hilltop Node" subtitle="direct message · anyone" />
      </div>
    </section>

    <section id="verse" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">For anyone</p>
          <h2><code>verse</code>: comfort, over the mesh</h2>
          <p>
            In disaster response, comfort and spiritual care are often missed. People who have lost a
            home, or can’t reach someone they love, need more than a weather report, and so do the people
            helping them.
          </p>
          <p>
            <code>verse</code> adds a layer for that. A chaplain can look up a passage to read with a
            family, a counselor can share one with someone who finds strength in it, and anyone can ask
            for one on their own.
          </p>
          <ul class="checks">
            <li><strong>No internet needed.</strong> The whole Berean Standard Bible comes with the node, so it still answers when the internet is down.</li>
            <li><strong>The verse of the day.</strong> Send <code>verse</code> alone for one of 237 well-known verses, the same for everyone that day.</li>
            <li><strong>Any verse, or a few.</strong> Send <code>verse john 3:16</code> or <code>verse ps 23:1-3</code>; short names like <code>jn 3:16</code> work too. Long passages come as numbered messages.</li>
            <li><strong>Only when asked.</strong> The reply goes to the person who asked, by direct message. The node never posts verses to a channel.</li>
          </ul>
        </div>
        <app-chat-demo [exchanges]="verse" title="Hilltop Node" subtitle="direct message · anyone" />
      </div>
    </section>

    <section id="admin" class="section alt">
      <div class="wrap">
        <header class="head">
          <p class="kicker">For the node’s admins</p>
          <h2>Post, test, advert, check on it and stop it</h2>
        </header>
        <ul class="commands">
          @for (c of commands; track c.name) {
            <li [id]="c.name">
              <div>
                <code class="usage">{{ c.usage }}</code>
                <p>{{ c.description }}</p>
              </div>
              <div class="exchange" [attr.aria-label]="'An example of ' + c.name">
                @for (m of c.demo; track $index) {
                  <code [class]="m.from">{{ m.from === 'node' ? '→ ' : '' }}{{ m.text }}</code>
                }
              </div>
            </li>
          }
        </ul>
      </div>
    </section>

    <section id="admins" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">Who may run what</p>
          <h2>Admins are chosen on the node itself</h2>
          <p>
            An admin is a radio, named on the node’s own computer, never over the mesh, so a lost radio
            can’t make more. You become the first admin when you install the node.
          </p>
          <div class="cta">
            <a class="btn btn-ghost" [href]="wiki + '/Admin-Commands#adding-an-admin'" target="_blank" rel="noopener">Adding an admin <app-icon name="arrow" /></a>
          </div>
        </div>
        <ul class="checks">
          <li>Each command can be for admins, for anyone, or turned off.</li>
          <li>Out of the box, <code>wx</code>, <code>forecast</code> and <code>verse</code> are for anyone and the rest are for admins. Keep <code>alert</code> for admins, or anyone could post to Public as the node.</li>
          <li>Updating an older node? Commands added since, such as <code>internet</code> in 1.10, stay off until you turn them on; the <a [href]="wiki + '/Admin-Commands#who-may-run-what'" target="_blank" rel="noopener">wiki shows how</a>.</li>
          <li>How often one radio may send commands is limited, so nobody can tie up the node.</li>
        </ul>
      </div>
    </section>
  `,
})
export class CommandsPage {
  protected readonly wiki = WIKI_URL;
  protected readonly commands = COMMANDS;
  protected readonly demo = ADMIN_DEMO;
  protected readonly wx = WX_DEMO;
  protected readonly forecast = FORECAST_DEMO;
  protected readonly verse = VERSE_DEMO;
  protected readonly wxStorm = WX_STORM;
  protected readonly wxParts = WX_PARTS;
}
