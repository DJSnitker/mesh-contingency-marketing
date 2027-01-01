import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChatDemo } from '../chat-demo';
import { CHANNEL_DEMO, INTERNET_DEMO, POST_PARTS, WIKI_URL } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-alerts-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChatDemo, Icon, RouterLink],
  template: `
    <header class="page-hero">
      <div class="wrap split">
        <div>
          <p class="kicker">Weather alerts</p>
          <h1>Every new alert, <span>posted once</span></h1>
          <p class="lede">
            Every 10 minutes the node asks the National Weather Service about your counties and posts each
            new alert to MeshCore’s Public channel. Anyone in range with a MeshCore radio sees it, with no
            internet and no phone signal on their end, and nothing to join or install.
          </p>
          <div class="cta">
            <a class="btn" [href]="wiki + '/Weather-Alerts'" target="_blank" rel="noopener">Weather Alerts in the wiki <app-icon name="arrow" /></a>
            <a class="btn btn-ghost" routerLink="/setup">Set up a node</a>
          </div>
        </div>
        <app-chat-demo [exchanges]="channel" title="Public" subtitle="channel · every radio in range" />
      </div>
    </header>

    <section id="post" class="section alt">
      <div class="wrap">
        <header class="head">
          <p class="kicker">What a post looks like</p>
          <h2>One line, made to fit</h2>
          <p>
            Details such as “moving east at 30 mph” don’t fit in a mesh message; they’re at weather.gov. When
            the Weather Service updates an alert (a warning extended, say), that’s a new alert, and it’s posted too.
          </p>
        </header>
        <div class="post-line" aria-label="An alert as it shows on the Public channel">
          <code>Hilltop Node: Taylor, TX ALERT: Severe Thunderstorm Warning | until Tue 6:00PM | Taylor; Jones</code>
        </div>
        <table class="spec">
          <thead>
            <tr><th scope="col">Part</th><th scope="col">What it is</th></tr>
          </thead>
          <tbody>
            @for (p of parts; track p.part) {
              <tr><td><code>{{ p.part }}</code></td><td>{{ p.meaning }}</td></tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    <section id="counties" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">Choosing counties</p>
          <h2>Your counties, by name</h2>
          <p>
            You name the counties when you install the node, and can change them any time. Just the county
            and state will do, such as Taylor, TX.
          </p>
        </div>
        <ul class="checks">
          <li>When it starts, the node checks each county and says which ones it’s watching.</li>
          <li>An alert several of your counties share is posted once, not once per county.</li>
          <li>The node remembers what it has posted, so a restart never repeats an alert.</li>
        </ul>
      </div>
    </section>

    <section id="filter" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Posting only some alerts</p>
          <h2>Every alert, or only the serious ones</h2>
          <p>
            Out of the box, every alert for your counties is posted, advisories and statements included. To
            post fewer, keep only the most severe, or only the kinds you name, such as tornado and flash
            flood warnings.
          </p>
        </div>
        <ul class="checks">
          <li>Severity is the Weather Service’s own: tornado and severe thunderstorm warnings rank high, most advisories low.</li>
          <li>An alert left out is still remembered, so loosening the filter later doesn’t post old ones.</li>
        </ul>
      </div>
    </section>

    <section id="test" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">The weekly test</p>
          <h2>So people know it works</h2>
          <p>
            Once a week, at a time you choose, the node posts a short test message, then the counties it
            watches. An admin can post the same test any time with
            <a routerLink="/commands" fragment="testalert"><code>testalert</code></a>.
          </p>
        </div>
        <ul class="checks">
          <li>It keeps the same local time across daylight saving.</li>
          <li>You can word the test message yourself.</li>
          <li>If the node is off at test time, that week’s test is skipped.</li>
        </ul>
      </div>
    </section>

    <section id="channel" class="section alt">
      <div class="wrap">
        <header class="head">
          <p class="kicker">The channel</p>
          <h2>Public, or one you pick</h2>
          <p>
            The alerts, the weekly test and admins’ own posts all go to the same channel.
          </p>
        </header>
        <ul class="safeguards">
          <li>
            <h3>Public, the default</h3>
            <p>
              Every MeshCore radio starts with the Public channel, so anyone in range reads what the node
              posts, with nothing to join.
            </p>
          </li>
          <li>
            <h3>A channel of your own</h3>
            <p>
              Post to a hashtag channel instead, such as #wx-test, to try the node out without posting to
              everyone, or for a group that wants its own. Join the same channel on your radio to see the
              posts.
            </p>
          </li>
        </ul>
        <p class="fine">
          Anyone in range reads what’s posted to Public, and anyone who knows a hashtag channel’s name can
          join it. Post nothing there you wouldn’t say to everyone.
        </p>
      </div>
    </section>

    <section id="internet" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">New in 1.10</p>
          <h2>If the node’s internet goes down</h2>
          <p>
            People listening need no internet, but the node does, to hear from the Weather Service. It
            checks its connection when it starts and every hour. If it’s down, the node messages its
            admins over the mesh, and again when it’s back.
          </p>
          <p>
            An admin can try to fix it from their radio:
            <a routerLink="/commands" fragment="internet"><code>internet reset</code></a> takes the
            connection down and back up.
          </p>
          <ul class="checks">
            <li><strong>One message an outage.</strong> Admins hear when it goes down and when it’s back, not every hour in between.</li>
            <li><strong>On by itself.</strong> The check needs no setting up, and you can turn it off.</li>
            <li><strong>Not a cure for everything.</strong> A reset can’t restart your router or fix your provider’s outage.</li>
          </ul>
        </div>
        <app-chat-demo [exchanges]="internet" title="Hilltop Node" subtitle="direct message · admins" />
      </div>
    </section>
  `,
})
export class AlertsPage {
  protected readonly wiki = WIKI_URL;
  protected readonly channel = CHANNEL_DEMO;
  protected readonly internet = INTERNET_DEMO;
  protected readonly parts = POST_PARTS;
}
