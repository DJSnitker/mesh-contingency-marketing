import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChatDemo } from '../chat-demo';
import { ABI_NODE, VERSE_DEMO } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-abi-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChatDemo, Icon, RouterLink],
  template: `
    <header class="page-hero">
      <div class="wrap">
        <p class="kicker">Abilene, Texas</p>
        <h1>The Abilene node: <span>{{ node.name }}</span></h1>
        <p class="lede">
          A Mesh Contingency node on the Abilene MeshCore mesh. It posts National Weather Service alerts
          for Taylor County and the {{ node.counties.length - 1 }} counties around it, answers anyone who asks
          for the weather or a Bible verse, and keeps track of radios that check in. Here’s how to reach it and use it.
        </p>
        <div class="cta">
          <a class="btn" routerLink="/abi" fragment="connect">Connect to it <app-icon name="arrow" /></a>
          <a class="btn btn-ghost" routerLink="/abi" fragment="checkin">Check in</a>
        </div>
      </div>
    </header>

    <section id="connect" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Step one</p>
          <h2>Get on the mesh</h2>
          <p>
            You need a MeshCore radio and the MeshCore app. Set the radio to the USA preset, the settings
            the Abilene mesh uses:
          </p>
          <table class="spec">
            <tbody>
              <tr><td>Frequency</td><td>{{ node.radio.frequency }}</td></tr>
              <tr><td>Bandwidth</td><td>{{ node.radio.bandwidth }}</td></tr>
              <tr><td>Spreading factor</td><td>{{ node.radio.sf }}</td></tr>
              <tr><td>Coding rate</td><td>{{ node.radio.cr }}</td></tr>
            </tbody>
          </table>
        </div>
        <ol class="checks">
          <li><strong>Find it.</strong> Look for <code>{{ node.name }}</code> among your contacts. It announces itself across the mesh every {{ node.advertHours }} hours; if it isn’t there yet, give it time, or get closer to a repeater.</li>
          <li><strong>Let it find you.</strong> Send an advert from your radio. The node adds radios it hears, and it only answers radios it knows.</li>
          <li><strong>Say hello.</strong> Send it <code>help</code> by direct message. It replies with what you can ask it.</li>
        </ol>
      </div>
    </section>

    <section id="alerts" class="section">
      <div class="wrap">
        <header class="head">
          <p class="kicker">Weather alerts</p>
          <h2>Warnings for the Big Country, as they’re issued</h2>
          <p>
            The node checks the Weather Service every {{ node.alertMinutes }} minutes and posts each new
            alert on the <strong>{{ node.alertChannel }}</strong> channel, which every MeshCore radio has.
            Nothing to join: if your radio is on the mesh, you’ll see them.
          </p>
          <p>
            A test goes out every <strong>{{ node.weeklyTest }}</strong>, so you know your radio is hearing it.
          </p>
        </header>
        <h3 class="county-head">Counties watched</h3>
        <ul class="county-list">
          @for (county of node.counties; track county) {
            <li>{{ county }}</li>
          }
        </ul>
      </div>
    </section>

    <section id="weather" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Ask it</p>
          <h2>The weather, by direct message</h2>
          <p>
            Message <code>{{ node.name }}</code> with <code>wx</code> and a zipcode or a county for the
            weather right now, or <code>forecast</code> for the next five days. Any alerts out for that
            place come first.
          </p>
          <ul class="checks">
            <li><code>wx 79601</code> or <code>wx Jones, TX</code>: now, today and tonight</li>
            <li><code>forecast 79605</code>: five days of highs, lows and rain chances</li>
            <li><code>help</code>: what you can ask it</li>
          </ul>
          <p class="fine">
            Anyone may ask, up to {{ node.publicRate }}. It works anywhere in the US, not only around
            Abilene. More in <a routerLink="/commands">Commands</a>.
          </p>
        </div>
        <app-chat-demo [exchanges]="demo" [title]="node.name" subtitle="direct message · anyone" />
      </div>
    </section>

    <section id="verse" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">Comfort</p>
          <h2>A Bible verse, when it’s needed</h2>
          <p>
            In a disaster, comfort and spiritual care are often missed. Message
            <code>{{ node.name }}</code> with <code>verse</code> for a Bible verse, for yourself or for
            someone you’re with. Chaplains and counselors can use it in their work, too.
          </p>
          <ul class="checks">
            <li><code>verse</code>: the verse of the day</li>
            <li><code>verse ps 46:1</code>: a verse you choose</li>
            <li><code>verse ps 23:1-3</code>: a few verses together</li>
          </ul>
          <p class="fine">
            The whole Bible is on the node’s computer, so this works even when the internet is down.
            More in <a routerLink="/commands" fragment="verse">Commands</a>.
          </p>
        </div>
        <app-chat-demo [exchanges]="verse" [title]="node.name" subtitle="direct message · anyone" />
      </div>
    </section>

    <section id="checkin" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Check-ins</p>
          <h2>Let the node know where you are</h2>
          <p>
            Join the hashtag channel <strong>{{ node.checkinChannel }}</strong> in the MeshCore app: add a
            channel and type its name. Then share your position on that channel; the app can send it for
            you. The node answers <code>&#64;[your name] checked in</code>, so you know it heard.
          </p>
          <p>
            Done for the day? Post <code>checkout</code> on the same channel.
          </p>
          <p>
            The node keeps each radio’s latest check-in on its map, with the nearest streets in words, so
            whoever runs it can see who’s out and where during a storm or an outage.
          </p>
        </div>
        <ul class="checks">
          <li><strong>Only on that channel.</strong> A position sent anywhere else, or by direct message, isn’t a check-in.</li>
          <li><strong>Others on the channel see it.</strong> Like any channel post, your position is seen by everyone who has joined {{ node.checkinChannel }}.</li>
          <li><strong>Kept until you check out.</strong> Your last check-in stays on the node’s map until you post <code>checkout</code>.</li>
          <li><strong>Its records don’t say where.</strong> The node’s logs note who checked in, never where.</li>
        </ul>
      </div>
    </section>

    <section id="privacy" class="section">
      <div class="wrap">
        <header class="head">
          <p class="kicker">Good to know</p>
          <h2>What the node keeps</h2>
          <p>
            The node’s records stay on its own computer. Only its admins can make it post an alert;
            everyone else gets the weather or a Bible verse. <a routerLink="/security">How it decides who’s who</a>.
          </p>
          <p>
            Want a node like this for your own area? <a routerLink="/setup">Set one up</a>.
          </p>
        </header>
      </div>
    </section>
  `,
  styles: `
    .county-head {
      margin: 28px 0 0;
      font-size: 1rem;
    }
    .county-list {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .county-list li {
      padding: 0.3rem 0.75rem;
      border: 1px solid currentColor;
      border-radius: 999px;
      opacity: 0.85;
      font-size: 0.95rem;
    }
  `,
})
export class AbiPage {
  protected readonly node = ABI_NODE;
  protected readonly demo = ABI_NODE.demo;
  protected readonly verse = VERSE_DEMO;
}
