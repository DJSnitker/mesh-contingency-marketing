import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WIKI_URL } from '../content';
import { Icon } from '../icon';

@Component({
  selector: 'app-console-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, RouterLink],
  template: `
    <header class="page-hero">
      <div class="wrap split">
        <div>
          <p class="kicker">On the node’s computer</p>
          <h1>Manage the node <span>on a full size screen</span></h1>
          <p class="lede">
            A page in a browser on the node’s own computer. Read and send the radio’s messages as the node,
            run the node’s commands with a click, change the radio’s settings, and see on a map where radios
            last checked in. Most of what the MeshCore app does for the radio, without picking up a phone.
          </p>
          <div class="cta">
            <a class="btn" [href]="wiki + '/Console'" target="_blank" rel="noopener">Console in the wiki <app-icon name="arrow" /></a>
          </div>
        </div>
        <figure class="shot">
          <img
            src="screenshots/console-map.webp"
            width="1048"
            height="726"
            alt="The console’s Map tab: outlines of 19 counties around Abilene, Texas, with their towns and highways"
          />
        </figure>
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
            Three tabs, Channels, Contacts and Map, are on the left, and what you pick is on the right:
            each message with who sent it, when, how far it came and how strong the signal was. It keeps
            itself up to date, and each tab shows how much is new.
          </p>
        </div>
        <ul class="checks">
          <li><strong>It starts empty, except team channels.</strong> It shows what the radio hears from when the node starts: the latest messages of each conversation. <a routerLink="/console" fragment="teams">Team channels</a> are recorded, and filled back in after a restart.</li>
          <li><strong>Only on that computer.</strong> Nobody else on the network, or on the mesh, can open it.</li>
          <li><strong>Nothing to install.</strong> It comes with the node, and works in any browser on that computer.</li>
        </ul>
      </div>
    </section>

    <section id="send" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">Messages</p>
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
          <li><strong>Know who’s who.</strong> Give a contact a first name, a last name and a note, such as their role. The name shows beside the radio’s in conversations and on the map, and stays on the node’s computer.</li>
          <li><strong>Easy to follow.</strong> Messages are grouped by day and by sender, and one that names the node is edged in orange.</li>
        </ul>
      </div>
    </section>

    <section id="radio" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Commands and settings</p>
          <h2>Run the node from the console</h2>
          <p>
            A bar across the top runs the node’s commands with a click: an advert, the node’s status, the
            weekly test, and the weather for any zipcode or county. The reply shows right on the page,
            and anything that reaches the whole mesh asks for a second click first.
          </p>
          <p>
            <strong>Radio…</strong> opens the radio’s settings: its name, power and position, its
            frequency (from MeshCore’s regional presets), its channels, and which new radios it adds. Pick
            any contact for more: find or trace its path, share it, or remove it. Log in to a repeater to
            see its status and neighbors, or type to its command line.
          </p>
        </div>
        <ul class="checks">
          <li><strong>No phone needed.</strong> What you’d usually set up in the MeshCore app is in the console, on the node’s own computer.</li>
          <li><strong>Careful with the big ones.</strong> Changing the frequency or rebooting asks twice. A factory reset, and copying the radio’s private key, are left out on purpose.</li>
          <li><strong>Passwords stay put.</strong> A repeater’s password goes to the radio and nowhere else, and the records never note what you typed to a repeater.</li>
        </ul>
      </div>
    </section>

    <section id="map" class="section">
      <div class="wrap split">
        <div>
          <p class="kicker">The map</p>
          <h2>Check-ins on a map</h2>
          <p>
            Radios check in by posting their position on a channel you choose, and check out by posting
            <code>checkout</code>. The node answers on the channel so they know it heard, and the Map tab
            shows each radio’s latest check-in on a map of your counties: towns and highways, then streets
            and county roads as you zoom in.
          </p>
          <p>
            Each check-in also says where it is in words, like <code>S 14th St &amp; Sayles Blvd</code>, so
            you can pass it on by voice or by message.
          </p>
          <p>
            Click a check-in’s pin to send that radio a direct message from the map, and see whether it was
            delivered. Point at a county for its name, or click it to zoom in.
          </p>
        </div>
        <ul class="checks">
          <li><strong>Works with no internet.</strong> The map is made once, when the node first starts, and kept on its computer. Nothing is fetched while you look at it.</li>
          <li><strong>Kept until they check out.</strong> Check-ins survive a restart, and you can clear one from the console.</li>
          <li><strong>Repeaters, too.</strong> The map shows the repeaters whose adverts say where they are, with when each was last heard.</li>
          <li><strong>Show what you need.</strong> Filters show or hide the main check-in channel, each team, and the repeaters.</li>
          <li><strong>Where stays out of the log.</strong> It says who checked in, never where. A team channel’s record has whatever was posted there, positions included.</li>
        </ul>
      </div>
    </section>

    <section id="teams" class="section alt">
      <div class="wrap split">
        <div>
          <p class="kicker">Team channels</p>
          <h2>A private channel for each team</h2>
          <p>
            Give each contingency team its own private channel, heard only by radios with its key, and its
            own color. Start one from the console’s Channels tab, pass its key to the team, and name it in
            the node’s settings; the node joins it every time it starts.
          </p>
          <p>
            Teams check in on their own channels the same way, and show on the map in their color. A radio
            checked in with two teams has a pin for each, and a dot for each beside its name in Contacts.
          </p>
          <div class="cta">
            <a class="btn btn-ghost" [href]="wiki + '/Console#team-channels'" target="_blank" rel="noopener">Setting up a team <app-icon name="arrow" /></a>
          </div>
        </div>
        <ul class="checks">
          <li><strong>Everything is recorded.</strong> Each message the node hears or posts on a team channel is saved on its computer, with who sent it and when. Tell your teams, so they know.</li>
          <li><strong>A restart loses none of it.</strong> The console fills each team’s conversation back in from the record, then adds what the radio kept meanwhile.</li>
          <li><strong>Only yours to read.</strong> The record stays on the node’s computer, in files only your account can open.</li>
        </ul>
      </div>
    </section>
  `,
})
export class ConsolePage {
  protected readonly wiki = WIKI_URL;
}
