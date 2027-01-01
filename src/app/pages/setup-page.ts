import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GUIDES, INSTALL_URL, WIKI_URL } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-setup-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <header class="page-hero">
      <div class="wrap split">
        <div>
          <p class="kicker">Run your own node</p>
          <h1>Set up <span>a node</span></h1>
          <p class="lede">
            A Linux computer, a MeshCore radio on its USB port, and about 15 minutes. One command installs
            everything as your normal account, and another checks it. Weather comes from the National
            Weather Service, free, with no sign-up.
          </p>
          <div class="cta">
            <a class="btn" [href]="wiki + '/Set-Up-a-Node'" target="_blank" rel="noopener">Set Up a Node in the wiki <app-icon name="arrow" /></a>
            <a class="btn btn-ghost" [href]="wiki + '/Troubleshooting'" target="_blank" rel="noopener">Troubleshooting</a>
          </div>
        </div>
        <div class="needs">
          <h2 class="small">You’ll need</h2>
          <ul class="checks">
            <li>A Linux computer that stays on, with the internet: a Raspberry Pi will do</li>
            <li>A MeshCore radio with the USB companion firmware, for the node</li>
            <li>Your own radio with the MeshCore app, to be the admin’s</li>
          </ul>
        </div>
      </div>
    </header>

    <section class="section alt">
      <div class="wrap">
        <ol class="setup-list">
          <li id="install">
            <div>
              <span class="n">1</span>
              <h3>Install it</h3>
              <p>
                Run one command on the node’s computer, as your normal account. It asks two questions: the
                counties to watch, and your radio’s key, so you’re the first admin. Then it installs
                everything and sets the node to start whenever the computer does.
              </p>
              <p>
                If a one-time step needs the computer’s admin, such as letting your account use the radio,
                it tells you exactly what to run.
              </p>
            </div>
            <div class="terminal">
              <div class="t-bar"><i></i><i></i><i></i><span>install</span></div>
<pre><code>curl -fsSL {{ installUrl }} | bash

Counties for weather alerts, e.g. Taylor, TX; Jones, TX: <span class="s">Taylor, TX; Jones, TX</span>
Your radio's public key, to be its admin (Enter to skip): <span class="s">a1b2c3...</span></code></pre>
            </div>
          </li>
          <li id="check">
            <div>
              <span class="n">2</span>
              <h3>Check it</h3>
              <p>
                With the radio plugged in, one more command checks everything: the radio, your settings and
                your counties. Then it starts the node and waits until it’s listening, and says plainly what
                to fix if something’s wrong.
              </p>
            </div>
            <div class="terminal">
              <div class="t-bar"><i></i><i></i><i></i><span>check</span></div>
<pre><code>~/mesh-contingency/install.sh --check

<span class="s">Running, with no warnings.</span>
The node is listening. Next: send it help from an
admin radio, and test a reboot.</code></pre>
            </div>
          </li>
          <li id="meet">
            <div>
              <span class="n">3</span>
              <h3>Meet it from your radio</h3>
              <p>
                Two radios can message each other once each has heard the other announce itself. The node
                announces itself when it starts; do the same from your radio (an advert, in the MeshCore
                app), then send the node <code>help</code>. Send <code>testalert</code> last: the test
                message and the counties watched should show on Public.
              </p>
            </div>
            <div class="terminal">
              <div class="t-bar"><i></i><i></i><i></i><span>from your radio</span></div>
<pre><code>help
<span class="s">→ commands: help, alert, testalert, advert, status, internet, wx, forecast, verse, shutdown. Send help &lt;command&gt; for usage</span>
testalert
<span class="s">→ testalert: posted to Public; next weekly test Wed 5:00PM CST</span></code></pre>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section id="day-to-day" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">Day to day</p>
          <h2>Start, stop, watch, update</h2>
          <p>
            Once it’s running, the node looks after itself: if the radio restarts or comes unplugged, it
            connects again by itself. The wiki has more on each of these.
          </p>
        </div>
        <ul class="checks">
          <li><strong>Start and stop</strong> it with <code>meshup</code> and <code>meshdown</code>, typed on its computer. Stopping it frees the radio for the MeshCore app; no alerts are posted until you start it again.</li>
          <li><strong>Watch</strong> what the node does with <code>meshlog</code>: names and command names, as they happen.</li>
          <li><strong>Update</strong> by running the install command again. It moves to the newest release and never asks questions or touches your settings.</li>
          <li><strong>Remove it</strong> by turning off its service and deleting its folder. If you keep team channels, copy their record first.</li>
        </ul>
      </div>
    </section>

    <section class="section alt">
      <div class="wrap">
        <header class="head">
          <p class="kicker">Documentation</p>
          <h2>The manual lives in the wiki</h2>
        </header>
        <ul class="guides">
          @for (g of guides; track g.title) {
            <li>
              <a [href]="g.url" target="_blank" rel="noopener">
                <span class="f-icon"><app-icon [name]="g.icon" /></span>
                <h3>{{ g.title }} <app-icon name="arrow" /></h3>
                <p>{{ g.body }}</p>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class SetupPage {
  protected readonly wiki = WIKI_URL;
  protected readonly guides = GUIDES;
  protected readonly installUrl = INSTALL_URL;
}
