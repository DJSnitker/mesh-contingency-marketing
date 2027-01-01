import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SAFEGUARDS } from '../content';

@Component({
  selector: 'app-security-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-hero">
      <div class="wrap">
        <p class="kicker">Built for a shared channel</p>
        <h1>Built to be <span>trusted</span></h1>
        <p class="lede">
          A node that posts to a channel everyone reads has to be sure who may make it speak. Mesh
          Contingency takes commands from its admins and nobody else, answering others only with the
          weather or a Bible verse. Its admins are chosen on its own computer, and its records stay there.
        </p>
      </div>
    </header>

    <section class="section alt">
      <div class="wrap">
        <header class="head">
          <p class="kicker">Safeguards</p>
          <h2>Who can make it speak</h2>
        </header>
        <ul class="safeguards">
          @for (s of safeguards; track s.title) {
            <li>
              <h3>{{ s.title }}</h3>
              <p>{{ s.body }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section id="computer" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">On the node’s computer</p>
          <h2>Your account, not the computer’s admin</h2>
          <p>
            The node, its files and its service belong to your normal account. The installer never asks for
            the computer’s admin password; when a one-time step needs it, it tells you what to run.
          </p>
        </div>
        <ul class="checks">
          <li>Keep the node’s settings private to you: whoever can change them chooses the admins. The node warns if they aren’t.</li>
          <li>You can read the installer before running it; the wiki shows how.</li>
          <li>Updates never touch your settings or what the node remembers.</li>
          <li>The names and notes you keep for contacts stay on that computer, and are never sent anywhere.</li>
        </ul>
      </div>
    </section>

    <section id="public" class="section alt">
      <div class="wrap">
        <header class="head">
          <p class="kicker">On the air</p>
          <h2>Public means public</h2>
          <p>
            The node’s automated messages either go to a channel or reply to a user’s message. Anything on
            a channel can be read by everyone on it: Public, which every MeshCore radio has, or a hashtag
            channel anyone who knows its name can join. A private channel, such as a team’s, is heard only by
            radios with its key. An admin’s <code>alert</code> goes to the alert
            channel as typed, as the node.
          </p>
        </header>
      </div>
    </section>
  `,
})
export class SecurityPage {
  protected readonly safeguards = SAFEGUARDS;
}
