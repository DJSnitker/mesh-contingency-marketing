import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WIKI_URL } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-console-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <header class="page-hero">
      <div class="wrap">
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
    </header>

    <section id="open" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Open it</p>
          <h2>Turn it on, then open it</h2>
          <p>
            The console is off until you turn it on. Then one command on the node’s computer opens it in
            your browser; the wiki has the steps.
          </p>
          <p>
            Two tabs, Channels and Contacts, list the conversations on the left, and the one you pick is
            on the right, with who sent each message, when, how far it came and how strong the signal was.
            It keeps itself up to date, and each tab shows how many new messages it has.
          </p>
        </div>
        <ul class="checks">
          <li><strong>It starts empty.</strong> It shows what the radio hears from when the node starts: the latest messages of each conversation. A restart forgets them, and they’re never saved.</li>
          <li><strong>Only on that computer.</strong> Nobody else on the network, or on the mesh, can open it.</li>
          <li><strong>The radio’s own channels.</strong> It shows the channels the radio has. Add a channel in the radio’s app to see it.</li>
        </ul>
      </div>
    </section>

    <section id="send" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">New in 1.5.0</p>
          <h2>Send as the node</h2>
          <p>
            Pick a channel, or someone on the Contacts tab, and type. It goes out from the node as
            one message, under the node’s name, like its alerts. A counter shows how much fits.
          </p>
          <p>
            Once you’ve messaged someone, what they send back is chat: it shows in the console, and the
            node doesn’t answer it with “unrecognized user or function”. Commands they’re allowed, like
            <code>wx</code>, still get an answer.
          </p>
        </div>
        <ul class="checks">
          <li><strong>See how it went.</strong> A message to a person is tried again until it gets through, and shows whether it was delivered. One on a channel shows whether it was sent.</li>
          <li><strong>Contacts like the app.</strong> Every contact on the radio, with its kind, when it was last heard and how many hops away. Search by name, show one kind or only favorites, and sort by last heard, last message or name.</li>
          <li><strong>Favorites first.</strong> Star any contact and it stays at the top of the list. The star is kept on the radio, not in the browser.</li>
          <li><strong>Nothing said is kept.</strong> The node’s records note where each message went, never what it said.</li>
        </ul>
      </div>
    </section>
  `,
})
export class ConsolePage {
  protected readonly wiki = WIKI_URL;
}
