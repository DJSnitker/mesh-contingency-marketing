import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WIKI_URL } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-console-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <header class="page-hero">
      <div class="wrap split">
        <div>
          <p class="kicker">On the node’s computer</p>
          <h1>The console: <span>the node’s radio, in a browser</span></h1>
          <p class="lede">
            A page in a browser on the node’s own computer for reading and sending the radio’s messages, as
            the node: every channel on the radio, with the node’s own alert and test posts, the direct
            messages people send the node, with its replies, and every contact on the radio. Channels and
            Contacts tabs, search, favorites and sorting work like the MeshCore app.
          </p>
          <div class="cta">
            <a class="btn" [href]="wiki + '/Console'" target="_blank" rel="noopener">Console in the wiki <app-icon name="arrow" /></a>
          </div>
        </div>
        <div class="terminal">
          <div class="t-bar"><i></i><i></i><i></i><span>config.toml</span></div>
<pre><code><span class="k">[console]</span>
enabled = true
port = 8737    <span class="c"># on 127.0.0.1 only</span>

<span class="c"># then</span>
systemctl --user restart mesh-contingency
~/mesh-contingency/.venv/bin/mesh-contingency-console</code></pre>
        </div>
      </div>
    </header>

    <section id="open" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Open it</p>
          <h2>One command, on that computer</h2>
          <p>
            It’s off unless <code>config.toml</code> turns it on. After a restart, run
            <code>mesh-contingency-console</code> as the user the node runs as: it checks the bot answers,
            then opens the page in your browser. <code>--print</code> shows the link instead.
          </p>
          <p>
            Two tabs, Channels and Contacts, list the conversations on the left, and the one you pick is
            on the right, with who sent each message, when, how many hops it came over and its signal. It
            refreshes every few seconds, and each tab shows how many new messages it has.
          </p>
        </div>
        <ul class="checks">
          <li><strong>It starts empty.</strong> It holds what the radio hears from when the bot starts: the newest 200 messages of each conversation, in memory only. A restart forgets them, and nothing is written to disk or the log.</li>
          <li><strong>Only this computer.</strong> The bot listens on 127.0.0.1 only. Each start makes a new key, and the link with it is in <code>console.url</code>, readable only by you. After a restart, open it again.</li>
          <li><strong>Only the radio’s channels.</strong> The radio hands over channel messages only for the channels in its slots. Add a channel in the radio’s app to see it.</li>
        </ul>
      </div>
    </section>

    <section id="send" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">New in 1.5.0</p>
          <h2>Send as the node</h2>
          <p>
            Pick a channel, or a companion radio on the Contacts tab, and type. It goes out from the node as
            one message; on a channel as <code>&lt;node name&gt;: &lt;text&gt;</code>, like its alerts. A
            counter shows how much fits.
          </p>
          <p>
            Once you’ve messaged someone, what they send back is chat: it shows in the console, and the
            node doesn’t answer it with “unrecognized user or function”. Commands they’re allowed, like
            <code>wx</code>, still get an answer.
          </p>
        </div>
        <ul class="checks">
          <li><strong>See how it went.</strong> A message to a contact is retried until the radio hears an acknowledgement, and shows <code>delivered</code> or <code>not delivered</code>. One on a channel shows <code>sent</code> or <code>not sent</code>.</li>
          <li><strong>Contacts like the app.</strong> Every contact on the radio, with its kind, when it was last heard and how many hops away. Search by name or key, show one kind or only favorites, and sort by last heard, last message or name.</li>
          <li><strong>Favorites first.</strong> Star any contact and it stays at the top of the list. The star is kept on the radio, not in the browser.</li>
          <li><strong>Nothing said in the log.</strong> The log says where each message went and how long it was, never what it said.</li>
        </ul>
      </div>
    </section>
  `,
})
export class ConsolePage {
  protected readonly wiki = WIKI_URL;
}
