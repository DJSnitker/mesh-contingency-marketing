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
          <h1>The console: <span>what the radio hears</span></h1>
          <p class="lede">
            A read-only page, in a browser on the node’s own computer, of the radio’s conversations: every
            channel on the radio, with the node’s own alert and test posts, and the direct messages people
            send the node, with its replies.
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
            Conversations are listed on the left, and the one you pick on the right, with who sent each
            message, when, how many hops it came over and its signal. It refreshes every few seconds and
            marks conversations with new messages.
          </p>
        </div>
        <ul class="checks">
          <li><strong>It starts empty.</strong> It holds what the radio hears from when the bot starts: the newest 200 messages of each conversation, in memory only. A restart forgets them, and nothing is written to disk or the log.</li>
          <li><strong>Only this computer.</strong> The bot listens on 127.0.0.1 only. Each start makes a new key, and the link with it is in <code>console.url</code>, readable only by you. After a restart, open it again.</li>
          <li><strong>It only reads.</strong> You can’t send from it: use your radio, or <code>alert</code>.</li>
          <li><strong>Only the radio’s channels.</strong> The radio hands over channel messages only for the channels in its slots. Add a channel in the radio’s app to see it.</li>
        </ul>
      </div>
    </section>
  `,
})
export class ConsolePage {
  protected readonly wiki = WIKI_URL;
}
