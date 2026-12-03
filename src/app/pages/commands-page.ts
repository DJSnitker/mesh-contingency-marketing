import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChatDemo } from '../chat-demo';
import { ADMIN_DEMO, COMMANDS, REPO_URL, WIKI_URL, WX_DEMO, WX_PARTS, WX_STORM } from '../content';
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
          <h1>Weather for anyone, <span>the rest for admins</span></h1>
          <p class="lede">
            The node answers direct messages, sent from the MeshCore app like any other message:
            <a routerLink="/commands" fragment="wx"><code>wx</code></a> from anyone, and the admin commands from its admins. Anything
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
          <p class="kicker">For anyone · more in 1.4.1</p>
          <h2><code>wx</code>: the weather there, by message</h2>
          <p>
            Anyone who messages the node <code>wx</code> and a zipcode (<code>wx 79601</code>), a county
            (<code>wx Taylor, TX</code>) or an NWS county code (<code>wx TXC441</code>) gets the weather
            there now and what’s coming, in one message. It needs the node’s internet, not theirs.
          </p>
          <p class="fine">
            Only radios in the node’s contacts get a reply. In the example config anyone may run it, since
            it only reads the weather.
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

    <section id="admin" class="section alt">
      <div class="wrap">
        <header class="head">
          <p class="kicker">For the node’s admins</p>
          <h2>Post, test, advert and check on it</h2>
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
          <p class="kicker">Adding an admin</p>
          <h2>A radio’s full key, in the config</h2>
          <ol class="numbered">
            <li><strong>Find the key.</strong> In the MeshCore app on the admin’s radio, share the contact to see it: 64 hex digits. The short 12-character prefix isn’t accepted, since another radio could copy it.</li>
            <li><strong>Add it</strong> to <code>[admins]</code> in <code>config.toml</code>. The installer’s second question writes the first one.</li>
            <li><strong>Restart</strong> the bot.</li>
            <li><strong>Advert from that radio</strong>, so the node has it as a contact.</li>
          </ol>
          <p class="fine">
            Admins can only be changed in this file, never over the mesh, so a lost radio can’t make more.
          </p>
        </div>
        <div class="terminal">
          <div class="t-bar"><i></i><i></i><i></i><span>config.toml</span></div>
<pre><code><span class="k">[admins]</span>
keys = [<span class="s">"&lt;first admin's key&gt;"</span>, <span class="s">"&lt;second admin's key&gt;"</span>]

<span class="c"># then</span>
systemctl --user restart mesh-contingency</code></pre>
        </div>
      </div>
    </section>

    <section id="permissions" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Who may run what</p>
          <h2>Admin, public or disabled</h2>
          <p>
            Each command has one permission. Making <code>help</code> public lets anyone see what the node
            has; making <code>alert</code> public lets anyone post to Public through the node, so don’t.
            <code>wx</code> only reads the weather, so it’s public in the example.
            How often one radio may run commands is limited per level in <code>[limits]</code>
            (<code>public_rate = "10/hour"</code> and <code>admin_rate = "none"</code> by default), or per
            command with <code>rate = "5/hour"</code>.
          </p>
        </div>
        <div class="terminal">
          <div class="t-bar"><i></i><i></i><i></i><span>config.toml</span></div>
<pre><code><span class="k">[commands]</span>
help      = {{ '{' }} permission = <span class="s">"admin"</span> {{ '}' }}
alert     = {{ '{' }} permission = <span class="s">"admin"</span> {{ '}' }}
testalert = {{ '{' }} permission = <span class="s">"admin"</span> {{ '}' }}
advert    = {{ '{' }} permission = <span class="s">"admin"</span> {{ '}' }}
status    = {{ '{' }} permission = <span class="s">"admin"</span> {{ '}' }}
wx        = {{ '{' }} permission = <span class="s">"public"</span> {{ '}' }}</code></pre>
        </div>
      </div>
    </section>

    <section id="your-own" class="section">
      <div class="wrap">
        <div class="head">
          <p class="kicker">Commands of your own</p>
          <h2>Built on mesh-commands</h2>
          <p>
            The commands run on <code>mesh-commands</code>, a small library in the repo with no imports from
            Mesh Contingency. Write a command against it, then name it in <code>config.toml</code> with
            <code>handler = "module:attr"</code>, or register it under the
            <code>mesh_contingency.commands</code> entry point group.
          </p>
          <div class="cta">
            <a class="btn btn-ghost" [href]="library" target="_blank" rel="noopener">The library’s README <app-icon name="arrow" /></a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class CommandsPage {
  protected readonly wiki = WIKI_URL;
  protected readonly library = `${REPO_URL}/blob/main/packages/mesh-commands/README.md`;
  protected readonly commands = COMMANDS;
  protected readonly demo = ADMIN_DEMO;
  protected readonly wx = WX_DEMO;
  protected readonly wxStorm = WX_STORM;
  protected readonly wxParts = WX_PARTS;
}
