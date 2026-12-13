`Unreleased`

* Added — **Codex II sheet for homesteads**: with a Codex theme, a homestead opens in the Codex style, with Description (cost, consumables and biography), Upgrades and Storage tabs. Upgrades and stored items can be added, edited, deleted, dropped onto the sheet and reordered (upgrades), and stored items have a quantity stepper; Observers can read every tab.
* Added — **roll a skill from the homestead sheet**: a Roll skill button (classic and Codex II sheets, for the homestead's owners) asks which of your characters rolls and which skill, with a search box. The dice dialog opens with that character's pool plus the modifiers of the homestead's upgrades for that skill, and its roll options card also offers the upgrades' optional buffs. The GM picks from the player characters.
* Added — **homestead upgrades can carry optional buffs**, edited under Modifiers like those on gear; they are offered only on rolls made from the homestead.
* Added — **roll options in the dice dialog**: a card on the right of the roll dialog offers Two weapons (same or different skills) on personal weapon attacks, and the options of the talents and qualities the roller has, starting with Auto-fire, Intense Focus, Frenzied Attack, Guns Blazing, Saber Swarm, True Aim, Sniper Shot and Point Blank. Ticking one changes the dice at once; its strain (wounds, for a rival) is charged only once the roll has posted, and the chat card names the options used.
  * As the GM, run `game.ffg.rollOptions.installLibrary()` once from a script macro: it creates the library's macros and links them into matching talents and qualities on your actors, world items, unlinked tokens and unlocked compendiums.
  * Beyond those eight, the library covers about 210 talents from the core and reSpecialized specialization trees, reviewed one by one. Ticking one can add results (Success, Advantage, Triumph, Threat), add your Force dice (your Force rating less committed dice, once per check), read the Destiny pool, trade Boost dice for results, roll with another characteristic or skill, or lower the difficulty, taking difficulty dice first and then challenge dice, down to a floor such as Easy. Against The Odds waits for a Daunting check. Either/or talents show a switch, and the chat card names the choice. Where the dialog cannot do a part of a talent (spending Force points, Pierce, most damage and crit bonuses, a Destiny Point), the option's hint says so.
  * Running `installLibrary()` again adds the macros and links for entries your world does not have yet, brings a library macro you never edited up to the library's current text, and leaves the macros you edited and the links already there alone.
  * An optional buff that lowers the difficulty now also removes a challenge die once no difficulty die is left.
* Added — **a red dot on the roll options tab** of the dice dialog when the card holds something this roll can use (Two weapons, an optional buff, or an option that isn't greyed out), so you notice it while the card is folded.
* Added — **roll option macros**: the GM writes what a talent or quality offers as JSON in a macro and drops it on the item's Roll options list (classic and Codex II item sheets, and the quality, attachment and talent-tree popups). Editing the macro changes every item that links it, and only the GM can change the links.
* Added — **roll options on initiative rolls**: rolling one combatant's initiative shows the roll options card beside the initiative dialog, with the options and optional buffs that fit the chosen skill; switching between Vigilance and Cool offers the card for that skill. Ticked options change the roll, their strain (wounds, for a rival) is charged once it has posted, and the chat card names them. A vehicle rolls with its Pilot's talents, and the Pilot pays.
  * Roll All and Roll NPCs ask first when a combatant has an initiative talent. **With talents** rolls the others together, then gives each talented combatant a dialog of their own; **All together** is the shared roll as before.
  * An option macro can be kept to initiative rolls with `"offer": {"initiative": true}`, or off them with `"initiative": false`.
* Added — **roll options can change the weapon's damage and critical rating** for one attack. Point Blank now adds its ranks to the damage, and Deadly Accuracy adds your ranks in its skill. The library has a Deadly Accuracy macro for each combat skill; Ranged (Heavy) is linked by default, so for another skill swap in that skill's macro on the talent. The chat card shows the new damage and crit, the roll options line names the change ("Point Blank 2 (+2 damage)"), and Apply Damage opens with it.
  * Run `installLibrary()` once more to update Point Blank and add Deadly Accuracy. A Point Blank macro you edited is named and left alone; add `"weapon": {"damage": "ranks"}` to it yourself.
* Changed — **Rapid Reaction, Get The Drop, On The Lookout and Ready for Anything are offered on initiative rolls** instead of on every Cool or Vigilance check. Ready for Anything keeps a row for Mass Combat checks (Leadership, Discipline, Knowledge (Warfare)), which, like Master Strategist, no longer shows on initiative rolls.
  * If you already ran `installLibrary()`, run it once more: it updates these library macros in place, so every link to them keeps working, and names any you edited, which it leaves alone.
* Fixed — **Codex II's strain recovery and Resilience crit recovery ignored the advantages and successes a skill adds** (from talents or gear): the dialog showed them, but the roll left them out. They now count, so with Advantages Heal Strain on, every 2 advantages recover 1 more strain.
* Fixed — **Codex II's Roll Resilience on a critical injury rolled no difficulty dice**, so almost any roll healed the injury. The check's difficulty is now the injury's severity (Average for severity 2, and so on), shown in the rolled pool.
* Fixed — **Codex II armour cards in the inventory ignored attachments and qualities**: a Defence or Soak bonus from an attachment's modification (or a quality) didn't show, only the armour's base value. The card now shows the total in brackets, as the classic sheet and the weapon cards do (for example `DEF 0 (1)`).
* Fixed — **the token HUD's status effects overlapped and spilled below their panel**, in every theme and with the Touch VTT module on. Icons sit in neat rows again, the list scrolls inside the panel, and touch devices get larger icons.
* Fixed — **dice codes in descriptions and biographies turned into glyphs that took over new text**: changing any other field on a sheet saved the drawn glyphs in place of `[CH]`, `[DI]` and the other codes, so on the next edit whatever you typed after a glyph took its colour and dice font. The codes you write are now kept as written, and text the bug already changed shows its codes again when you open it in the editor; saving it repairs it.
* Fixed — **one combatant could stop a whole initiative roll**: a combatant without a token, a vehicle with no Pilot, or a combatant whose actor was deleted. A combatant without a token now rolls; the others are skipped with a warning naming them, and everyone else still rolls.
* Fixed — **the Hyperdrive import lost the +1 from a Dedication talent**: a character showing Cunning 4 in Hyperdrive arrived with 3. The Dedication is now added on top, and the XP check now charges 10 XP more for a specialization from outside the career, so an export whose XP balances no longer gets a mismatch warning.
  * Re-import a character that bought Dedication, or raise that characteristic by 1 on the actor.
* Fixed — **Hyperdrive-imported talents showed "Missing macro" for their roll options** when the specialization or talent came from a module compendium that a different world had linked. The importer now links them to this world's roll option macros, once `installLibrary()` has created them.
  * For a character already imported, run `game.ffg.rollOptions.installLibrary()` again: it replaces the dead links on actors' items.
* Changed — **optional buffs moved onto the roll options card**, and a pool the GM sends to a player now arrives with its buffs and options ticked but not locked, so the player can untick them.
* Changed — **Configure Codex is now listed below Skill List Import** in Configure Settings, because Codex II now registers its own settings ahead of its move to a separate module.
* Added — **Apply Crit counts the attacker's Lethal Blows**: +10 per rank on a Critical Injury roll, shown beside Vicious in the crit dialog, where it can be adjusted. It does not apply to a vehicle's Critical Hit.
* Added — **optional buffs**: weapons, armour, gear, talents and attachments can carry named, situational bonuses (say "+1 Boost on Charm with Hutt Cartel members"), edited under Modifiers on both the classic and the Codex II item sheets. The dice dialog lists the ones that fit the roll, unticked; tick one when it applies, and the chat card names the buffs used.
* Added — **the classic actor sheet has the carried toggle** the Codex inventory already had, on weapon, armour and gear rows. An item marked not carried leaves encumbrance, as before, and offers no optional buffs.
* Fixed — **rolls opened by modules such as Token Action HUD showed no roll options or buffs tied to a skill**: the module opens the dice dialog without naming the skill's key, characteristic and rank. The dialog now works them out from the actor, so these rolls offer the same options and buffs as a roll from the sheet.
* Fixed — **crew rolls and skill rolls from modules such as Token Action HUD ignored the skill's upgrades** (from talents, for example), which a roll from the sheet applies. They now apply them too.
* Fixed — **a roll that failed to reach chat still used up the actor's one-check effects and a round of ammo**. Both are now spent only once the roll has posted, so the roll can simply be made again.
  * The same holds when a module cancels the chat message: nothing is spent, and no roll option strain is charged.
* Fixed — **Apply Crit added nothing when the table row links an item from a compendium**: the draw appeared in chat, but the target got no injury. Compendium items are now added like world items, and a row with no linked item says so instead of failing silently.
* Fixed — **an Apply Crit total above the table's highest row was quietly rolled again until it fit**, so the worst results never came up. It now lands on the top row (the book's 151+).
* Fixed — **Apply Crit posted its result publicly even after a whispered or blind attack**. The draw and the injury now go to whoever saw the attack.
* Fixed — **Apply Damage against a vehicle pre-filled Breach as 10 armour per rank**, so Breach 1 got through up to 10 armour. Against a vehicle, Breach now gets through 1 armour per rank and Pierce none; against characters it is still 10 soak per rank.
* Fixed — **attacks made from Token Action HUD counted the target's defence twice** ([#104](https://github.com/YeNov/StarWarsFFG/pull/104)), so a target with defence 2 added 4 setback dice instead of 2 (since 2.1.3). Attacks from the character sheet were not affected.
* Fixed — **the Codex + and − buttons on a minion group or minion vehicle group now behave at the ends**. + on a group wiped out by a big hit brings back exactly one member (it left the group wiped out), + on a group that has lost nobody changes nothing (it cleared a single point of damage), and − on a wiped-out group changes nothing (after a big hit it lowered the damage).
* Fixed — **every minion kill after the first left one extra wound on the next minion**, so the group lost members early (with 3 wounds per minion, a kill at 4 wounds went to 8 instead of 7). The classic sheet's Kill Minion button and a critical hit on a minion group now remove exactly one minion each time and keep any damage already on the next; a kill with no minion left does nothing.
* Fixed — **the Hyperdrive importer now looks in every configured compendium and in the world items**, whatever you have switched off in your own PC Wizard Content sources panel. This covers species, careers, specializations, force powers, backgrounds, obligations, motivations and gear. A compendium you had switched off, or world items you had not switched on, were skipped, so what the character owned came out unresolved. Each import also reads them as they are at that moment, so an item edited between two imports is matched as edited. A world copy of a compendium item (same import ID) is ignored in favour of the compendium item, so it does not make the import stop to ask which of the two you mean.
* Fixed — **a compendium listed twice in one of the Compendiums settings under Configure XP Spending** (Item Compendiums, Species Compendiums and the rest) **no longer shows its items twice**: not in the PC Wizard's lists and Content sources panel, and not in the classic sheet's buy dialogs for specializations, signature abilities, force powers and talents.
* Fixed — **unlearning talents in the character creator works again after resuming a saved build whose specialization tree changed**. Unlearn did nothing there, and a purchase for a talent the specialization no longer has kept costing its XP; the next Unlearn now drops that purchase and gives the XP back.
* Fixed — **a quality dropped into an attachment's Modifications now counts as installed**. Its Installed? box showed unticked, and the weapon's quality list, dice pool, damage and crit, armour soak and defence, Apply Damage's Beskar and Cortosis check and innate talents left it out, although its stat bonus already applied. It now shows ticked and counts everywhere until you untick it.
  * Attachments imported from OggDude data list their optional modifications without an installed state, so these now count as installed as well. Untick Installed? on each one the character has not fitted.
* Fixed — **a modifier switched off with its Enabled box came back on the next time the item was equipped or unequipped**. The box now keeps the choice on the modifier itself, so it stays off until you tick it again.
  * A modifier switched off before this version still comes back on at the next equip or unequip; untick it once more and it stays off.
* Fixed — **a weapon with special ammo loaded stopped firing once its own Limited Ammo ran out**, saying "Not enough ammo!" with magazines still in the inventory. With the FFG Star Wars Enhancements module's special ammo, the loaded ammo is now the weapon's magazine: each shot is checked against it and spends from it, and the weapon's own counter is left alone while it is loaded.
  * Needs the next FFG Star Wars Enhancements release as well; with an older module the weapon keeps spending its own counter.

`2.1.6`
Parry and Reflect in Apply Damage, a GM-set default sheet theme for the table, and fixes for players browsing compendium items and read-only Codex sheets. Codex II moves to a separate module in the next release.

* Changed — **the version update message warns that Codex II will be moved to a separate module with the next release**, so tables using the Codex II sheets know ahead of time.
* Added — **Apply Damage offers Parry and Reflect** ([#101](https://github.com/YeNov/StarWarsFFG/pull/101)). When the target has one that fits the attack, a toggle reduces the hit before soak and charges its cost (strain, or wounds for a rival) in the same update, without showing the target's ranks; it is greyed out when paying would incapacitate them. A GM-only **Parry & Reflect** settings menu edits which talents count and switches to the reSpecialized Block and Deflect rules.
  * Reload Foundry on every connected client. Parry and Reflect can only be applied once the GM (or, with no GM, the owners of the target) runs this version; ordinary damage keeps working meanwhile.
* Added — **the GM can set the table's default sheet theme** ([#102](https://github.com/YeNov/StarWarsFFG/pull/102)), for example Codex II in a chosen colour scheme. **GM's Default Sheet Theme** in Configure Codex applies to everyone whose own Default Sheet Theme is on the new **Use the GM's default**, where every user starts; anyone can still pick their own theme.
  * A player who already picked a theme keeps it. To follow the GM instead, they choose Use the GM's default in Configure Codex.
* Fixed — **players got "lacks permission to update Item" errors just for opening a weapon, armour or gear item from a compendium** ([#102](https://github.com/YeNov/StarWarsFFG/pull/102)), typically while browsing gear during character creation. Opening the sheet tried to save an empty Sheet Options entry onto the item; opening a sheet no longer writes anything. An item sheet you can't edit (for example one in a locked compendium) also no longer offers Sheet Options, and no read-only Codex sheet offers the Scheme picker, since neither choice could be saved.
* Fixed — **players with Observer access were stuck on the first tab of a Codex sheet** ([#102](https://github.com/YeNov/StarWarsFFG/pull/102)) and could not expand an item card to read it, on a shared character or on anything browsed in a compendium. They can now switch tabs, expand item cards and force power details, open the specializations and signature abilities a career lists, and expand a collapsed Codex header for themselves. The Medicine and Mechanics failure markers on a crit, which allies use to send the mark to the GM, now work for them too.
* Fixed — **the "what's new" link in the version update message went to the wiki's front page**, the same place as the System Wiki link two lines below it. It pointed at a per-version wiki page this fork does not keep, and GitHub quietly redirects a missing wiki page to the front page. It now opens that version's release notes, which are written for every release.

`2.1.5`
A sixteen-chapter new-user tutorial on the wiki, turning a die to an adjacent face for Unmatched Fortune, dark-theme readability fixes, and armor qualities respected when damage is applied.

* Fixed — **players were spammed with "lacks permission to update ActiveEffect" errors**, several at a time, whenever another player's character was loaded. With the Status Icon Counters module enabled, the system's bridge to it ran on every connected client for every Active Effect change anywhere in the world, so each player's browser tried to rewrite effects on actors they do not own. On the GM's browser, where the write was allowed, it also saved a copy of the whole effect into each of that effect's own changes. The bridge now runs only on the client that moved a counter, only for effects that client owns, and writes the stored values rather than the display ones.
* Added — **a [new-user tutorial](https://github.com/YeNov/StarWarsFFG/wiki/Tutorial) on the wiki**, sixteen illustrated chapters covering GM setup (content for the PC Wizard and Hyperdrive importer, crit tables, the Group Manager, Obligation/Duty/Morality rolls) and play at the table (Edit Mode, spending XP, adversary and vehicle rolls, initiative, damage and crits, healing, status effects and NPCs).
* Added — **Turn to adjacent face, for the Unmatched Fortune signature ability**, so nobody has to rotate a 3D die to find its neighbours. Right-click a die in a posted roll to see the face it rolled and every face sharing an edge with it; pick one and the die turns to it, the roll's result updates for everyone, and the card is marked Modified. Neighbours follow the real FFG dice, so they can differ from the Dice So Nice 3D die, and Force dice can't be turned.
* Changed — **Add result is also in a die's right-click menu on a posted roll**, so adding a symbol no longer means hunting for blank space on the card to right-click.
* Fixed — **the two-threat face of Difficulty and Challenge dice was labelled "1 threats"** in English, German, Portuguese and Ukrainian.
* Fixed — **weapon chat cards were unreadable under Foundry's dark Applications theme**. The card is drawn on light parchment, but its damage and critical values, qualities and the Apply Damage / Apply Crit buttons took their colours from the dark theme, leaving black-on-black boxes and invisible text. The card now keeps the colours it is designed for under either theme.
* Fixed — **the Accept / Cancel buttons in system dialogs were unreadable**, dark text on the dark bar Foundry draws behind a dialog's footer. This covers the sheet options, Apply Damage and Apply Crit windows as well as the dice pickers behind a posted roll.
* Fixed — **Override in the Hyperdrive importer took the character away from its player**. Replacing an existing character now keeps who owns it and which folder it is in, so a GM can re-import a player's updated build without re-granting access.
* Fixed — **re-importing an OggDude dataset with Delete Existing Compendiums left the old Obligations pack in place**, so obligations dropped from the newer dataset stayed in it. That pack is now cleared like the others.
* Fixed — **the OggDude importer listed motivations as `SWFFG.ItemsMotivations`** instead of "Motivations".
* Fixed — **the Edit Mode tour said reloading the page turns Edit Mode off**. It stays on after a reload, and the tour now says to turn it off in Sheet Options.
* Fixed — **the version update message linked to the upstream repository**. Its changelog and wiki links now point at this fork, which is the version you are actually running.
* Fixed — **players had no dice-pool button under the chat box on Foundry V14**, only the GM did. Players can build and roll an arbitrary pool from chat again, as on V13.
* Fixed — **Apply Damage now respects Beskar and Cortosis on worn armor**, including active, unbroken attachment mods. Pierce and Breach no longer bypass the wearer's soak; the GM whisper names any of these protective qualities present.

`2.1.4`
Minion vehicle groups, the Adversary talent on vehicles, Codex sheet fixes, and V14 fixes for the combat tracker menu and Sheet Options ticks.

* Fixed — **ticked options in the Sheet Options window showed a small blank rectangle instead of a tick on Foundry V14** ([#91](https://github.com/YeNov/StarWarsFFG/pull/91)). Enable hyperdrive, Minion Vehicle and the other on/off options on actor and item sheets show their tick again, as on V13.
* Added — **minion vehicle groups** for squadrons of identical craft ([#90](https://github.com/YeNov/StarWarsFFG/pull/90)). Tick *Minion Vehicle* in a vehicle's Sheet Options and its Hull Trauma Threshold becomes per vehicle: the group pools hull trauma, loses a vehicle each time the damage passes another vehicle's threshold, and a critical hit destroys one vehicle. Crew group skills (a TIE Pilot minion's Gunnery, say) roll at vehicles left − 1, and both vehicle sheets and the token tally show how many are left; System Strain stays one track for the group.
  * Turning it on unlinks the vehicle's prototype token so each token placed is its own group. Tokens already on a scene keep their link, so replace them.
* Changed — **the Codex vehicle sheet's Silhouette, Speed, Handling and Armour row now spans the full width** above the stats and the Defence panel, instead of sitting in the left column ([#90](https://github.com/YeNov/StarWarsFFG/pull/90)). A minion vehicle group's Codex sheet also leaves out the System Strain box, as a minion sheet has no strain box, so Group Strength takes that row.
* Changed — **Enable Ammo no longer disappears from a weapon's Sheet Options when the world uses the Limited Ammo quality** ([#89](https://github.com/YeNov/StarWarsFFG/pull/89)). It is shown greyed out with a note that ammo comes from the quality, so it is clear why it can't be ticked; the weapon's own setting is kept for if the world setting is turned off again.
* Fixed — **the Codex character sheet closed every expanded card whenever it refreshed** ([#89](https://github.com/YeNov/StarWarsFFG/pull/89)), for example when a status effect was toggled from the token HUD or another player edited an item. Weapon, armour, gear, talent and Force power cards you had open now stay open while the dice pools and other values update around them.
* Fixed — **quick clicks on a Codex weapon's Ammo − and + buttons got lost** ([#89](https://github.com/YeNov/StarWarsFFG/pull/89)). Clicking + three times fast could add only one round, because each click counted from a number the previous click had not saved yet. Every click now counts, in order. Another player spending a shot also no longer scrolls your open character sheet back to the top and collapses its expanded weapon cards; the count just changes in place.
* Fixed — **an Obligation, Duty or Morality entry's card stayed stuck on its old type when you changed it** ([#89](https://github.com/YeNov/StarWarsFFG/pull/89)). The new type was saved, but the card kept its old heading and kept offering Magnitude where Morality needs a Subtype (and the reverse) until it was closed and reopened. It now redraws as soon as you pick the type, on both the Codex and classic sheets.
* Fixed — **large quantities overflowed their Codex inventory card** ([#89](https://github.com/YeNov/StarWarsFFG/pull/89)), running over the − and + buttons, into ENC and across the item's name. The QTY column now fits up to four digits; a longer count shows its first three digits and ".." (e.g. 100..), with the full number on hover.
* Added — **vehicles can carry the Adversary talent** ([#88](https://github.com/YeNov/StarWarsFFG/pull/88)). Attacks targeting the vehicle then get the roll dialog's Adversary pool, upgraded once per rank as against an NPC, and its token shows the Adversary badge. The talent is listed on the Bio tab (Description on the classic sheet), greyed out at rank 0; vehicles still refuse every other talent.
* Fixed — **an Adversary badge stayed on the token after the talent was deleted or lowered to rank 0** ([#88](https://github.com/YeNov/StarWarsFFG/pull/88)), until the scene was reloaded. It now comes off straight away.
* Fixed — **the combat tracker's right-click menu on Foundry V14 ran Foundry's own Update and Remove instead of the system's** ([#87](https://github.com/YeNov/StarWarsFFG/pull/87)). Update did nothing on an unclaimed slot; the menu now offers Update Initiative again and Remove uses the system's slot-aware removal, as on V13.

`2.1.3`
Vehicle defence zones, Obligation, Duty and Morality that add up, a reworked Group Manager, and fixes for simultaneous damage and Destiny actions.

* Fixed — **Codex speed, shield and committed Force-dice buttons now preserve rapid clicks from multiple players** ([#84](https://github.com/YeNov/StarWarsFFG/pull/84)). Changes appear immediately on your sheet while one elected client saves each adjustment; acknowledgments reconcile the display without saving stale form values over newer changes.
  * Reload Foundry on every connected client so all players use the new button protocol.

* Added — **Failure and Threat status effects** ([#83](https://github.com/YeNov/StarWarsFFG/pull/83)), for the next check or for the rest of the combat, alongside the existing Boost, Setback, Success and Advantage ones in the token HUD. Each adds one Failure or Threat to every check the character makes; the next-check version is removed once they roll, and the combat version once they leave the combat or it ends.
* Changed — **the token HUD's dice statuses are grouped** ([#83](https://github.com/YeNov/StarWarsFFG/pull/83)) so they're easier to find: first the dice added to the next check, then the dice added for this combat, then the fixed results (Success, Advantage, Failure, Threat) for the next check and for this combat.
* Changed — **the Success and Advantage "This Combat" icons now leave a thin gap around their arrow** ([#83](https://github.com/YeNov/StarWarsFFG/pull/83)), as the new Failure and Threat ones do, so the arrow stays distinct from the symbol on the dark token HUD.
* Fixed — **Obligation and Duty entries now count towards a character's Obligation and Duty** ([#81](https://github.com/YeNov/StarWarsFFG/pull/81)). The number on the sheet used to be a separate figure that no entry ever changed. It is now a baseline: outside Edit Mode each box shows the baseline plus every entry's magnitude, read-only, and in Edit Mode you edit the baseline. A box now also appears whenever it holds a value, not only when the character has entries, and every box appears in Edit Mode so one can be set from nothing. Characters built with the wizard or an importer keep the number they had, since their entries come in at 0. Morality and Conflict are unchanged and still set by hand.
  * **If you typed the entries' total into the box yourself, it now counts twice.** Enter Edit Mode and set the box to whatever is not already in an entry — usually 0.
* Fixed — **the Codex sheet had no Duty box, and its Obligation entries could not be turned into Duty or Morality or given a magnitude** ([#81](https://github.com/YeNov/StarWarsFFG/pull/81)). The entry card now has the classic sheet's Type, Magnitude and, for Morality, Subtype; the character sheet shows a Duty box beside Obligation, Morality and Conflict whenever the character has one; and the entries list says which each entry is.
* Fixed — **the Group Manager's Obligation and Duty tables left out entries added on a character sheet** ([#81](https://github.com/YeNov/StarWarsFFG/pull/81)), so a character's Duty could be set and still never be rolled. The tables are now built from each character's entries plus its baseline, and an entry with a blank magnitude no longer throws off every range after it. The roll buttons now show only to the GM, who is the only one they ever worked for.
* Added — **Triggering Morality in the Group Manager** ([#81](https://github.com/YeNov/StarWarsFFG/pull/81)), following the Force and Destiny Core Rulebook, p. 323. A Morality table lists each character's score with their Emotional Strengths and Weaknesses, and its d100 names whoever's Morality is closest — everyone equally close, since the rules give no tie-break. It is shown to the GM only, and the chat message names the emotions to engage but never the score, as the rules let a player keep it secret.
* Added — **the Grant XP dialog remembers who you left unticked** ([#81](https://github.com/YeNov/StarWarsFFG/pull/81)), so it reopens the way you left it, whether you granted or cancelled. A character created since starts ticked, so nobody is quietly left out; selecting tokens first still ticks just those characters, and doing so leaves the remembered choice alone. It is kept per browser.
* Changed — **the Group Manager's Obligation, Duty and Morality tables now sit in tabs** ([#81](https://github.com/YeNov/StarWarsFFG/pull/81)) under a Group Rolls heading, instead of one long column: one tab for each table the group uses, each ending in a "Roll for group …" button, and the tab you pick stays picked while the window refreshes. Group Actions moved up, above the Player Characters table.
* Fixed — **pressing any button in the Group Manager could undo Destiny Pool changes made since you opened it** ([#81](https://github.com/YeNov/StarWarsFFG/pull/81)). Every one of its buttons also saved the pool as the window had first shown it, and the window never refreshed, so a point a player flipped or rolled in the meantime was quietly put back; closing it did the same. The Group Manager now keeps itself up to date as characters, their entries, players and the pool change, saves only a pool number you actually typed, and sends its flip buttons through the same queue as the Destiny Tracker — so its flips now post the same chat card.
* Added — **an Empty the Destiny Pool button in the Group Manager** ([#81](https://github.com/YeNov/StarWarsFFG/pull/81)), between its flip buttons, for clearing last session's points before you request a new Destiny roll. It asks first, goes through the same queue as every other change to the pool so nothing in flight is lost, and says so in chat.
* Fixed — **granting XP to the group could not reach a player who was logged out** ([#80](https://github.com/YeNov/StarWarsFFG/pull/80)). The Group Actions XP button paid whichever characters the group manager happened to be listing, and on the default "Active Only" list mode an absent player has no row there at all. It now opens a list of every player character with a tick box each — absent players included, marked "offline" — so you pay the ones you mean to. Everyone starts ticked the first time, unless you select tokens on the canvas first, in which case only those characters do.
* Added — **vehicles now defend with the zone you are actually shooting at.** Target a single vehicle with a weapon and a card appears beside the roll dialog showing its defence zones. Fore is picked for you; click another wedge if the attack comes from elsewhere, and that zone's shields join the pool as setback dice. The zone is recorded on the roll's chat card, so whoever applies the damage knows which side was hit. The card collapses to a tab and reopens on click, and rolling without a zone picked is still allowed — the card and the chat message both say so.
* Added — **small craft now defend in two zones, fore and aft** ([#82](https://github.com/YeNov/StarWarsFFG/pull/82)), following the rules for silhouette 4 and below — on both vehicle sheets and on the roll dialog's zone card. Every vehicle also gets a Defence zones choice under Sheet Options, on both the classic and Codex sheets: Auto reads it off the silhouette, or force Two or Four for an oddball craft, and the sheet redraws its zones as soon as you accept ([#85](https://github.com/YeNov/StarWarsFFG/pull/85)). The ratings of zones that are out of play are kept rather than cleared, and come back if you set the craft to four zones again.
* Added — **vehicle defence zones can be switched off**, under Combat settings, and are on by default. With them off, attacks against vehicles ignore shields entirely and no zone card appears; defence against characters is unaffected and stays governed by Use Defence.
* Added — **the Setback die count can now be taken below zero**, so talents that partially ignore a target's defence can be applied by hand. Right-click Setback down past zero and the target's defence is cancelled by that much; the pool never rolls fewer than no setback dice, so going further down simply has no further effect.
* Fixed — **shooting at a vehicle with a personal weapon broke the roll.** Vehicles have per-zone shields rather than the melee/ranged defence a character has, and the system looked for the stat they do not have, so the attack failed outright instead of rolling.
* Fixed — **ship weapons ignored the defence of whatever they were shot at.** A ship weapon fired at a character never picked up their ranged defence, because only personal weapons were being checked.
* Fixed — **a defender targeted after the roll dialog opened was ignored.** Defence was worked out the moment you clicked the attack and never revisited, so targeting someone afterwards added nothing and switching targets rolled the previous defender's number. It now follows your targets while the dialog is open.
* Fixed — **the adversary rank badge on a token ignored the size of the token it sat on**. It was drawn at a fixed pixel size in a fixed spot, so on a scene with a coarser or finer grid — or on any token bigger than one square — it shrank to a speck in the middle of the token, or hung off the bottom of a small one. The badge is now sized and placed relative to the token, so it looks the same on every scene.
* Fixed — **the minion tally on a token ignored the size of the token it sat on**, the same way the adversary badge did. The pips keeping count of a group were drawn at a fixed size wherever they went, so on a coarser grid they shrank to specks, and on a finer one a full group's row came out wider than the token and hung off both edges. The tally is now sized and placed relative to the token, along with the ∞ marker shown for groups too large to draw.
* Fixed — **simultaneous hits could overwrite each other's damage**. Damage, crits and minion kills now run one at a time per target across players and GMs, preserving owner permissions; without a GM, one active owner handles owner actions. Forwarded actions confirm completion before reporting success.
* Fixed — **slow apply requests now stay pending and accept late confirmation**, with status checks that never resend the damage. Duplicate requests are recognized during the writer's session; when no GM is connected, damage still applies but its detailed GM whisper is omitted.
* Fixed — **simultaneous Destiny tracker actions could lose points, including when multiple GMs were connected**. Flips, rolls and GM add/remove actions now share the active GM's queue; flips check the available points when applied.
* Fixed — **Destiny flip chat cards and refusal notices could disappear during a GM add/remove or roll**. Each processed flip now produces its own announcement with the resulting pool totals, regardless of which action started processing the queue.
* Fixed — **applying damage could wait forever if the applying client dropped off**. A player whose hit was being written by the GM sat with no answer once that GM disconnected, and kept asking a seat nobody was in. They are now told the outcome is unknown and to check the target before applying it again, because a write that was already under way cannot be taken back.
* Fixed — **rolling a check did needless work on every roll**. The sheet data the roll dialog reads was re-rendering the descriptions of a character's obligations, motivations and background each time, output no dice window ever shows. Noticeable only on a busy world, and nothing on screen changes.
* Fixed — **a character's carried encumbrance, and other values an attachment or quality adjusts, could show the figure from before your last edit**. The system worked out an item's adjusted numbers in the background, and the actor added its gear up without waiting for them, so it used the previous pass's values. Items are now worked out before the actor reads them, so the totals on the sheet match the gear.
* Fixed — **dice in a roll’s chat message could wrap into ragged rows**, stranding one or two dice at the right-hand end of a line with the rest on the line below and a gap in between. Die faces are drawn at slightly different heights depending on their shape, and the old layout let a shorter die’s bottom edge catch the die that wrapped after it. Most visible on long pools that include Boost or Setback dice, and on the Genesys dice theme.
* Fixed — **a talent added twice became two separate copies instead of going up a rank**. The sheet showed "Grit 2" while the character actually carried two Grit items, which then drifted apart: editing one left the other stale, and the tier you set on one might not be the one displayed. Buying, dropping or importing a talent a character already has now raises that talent's rank, and a talent with no ranks can't be added twice at all.
  * **Characters with duplicates from before this are not repaired automatically.** As a GM, run `await game.starwarsffg.repairDuplicateTalents({dryRun: true})` in the console to see what would merge, then without `dryRun` to do it. Groups whose descriptions, modifiers, effects or other behavior differ are reported and left untouched for manual review.
  * Refunding a rank in the XP log now takes back one rank instead of deleting the whole talent, and removing a species gives back only the ranks that species granted — it used to delete a same-named talent the character had bought.
* Fixed — **a world could fail to load with "Maximum call stack size exceeded"** while preparing a scene's unlinked tokens. The Edit Mode ownership check read a token's data in a way that built the token's actor all over again, which built it again, and so on. It now reads the stored data directly. Only worlds with Edit Mode left enabled on an actor were affected.
* Added — **the Codex sheet groups talents under "Tier 1", "Tier 2" ... headings** instead of one flat list, so it is easier to see where a character sits in a tree. A talent's own tier (the one on its item sheet) decides where it lands, so changing it moves the card; a talent that exists only inside a specialization tree is placed by its row in that tree. On by default; turn it off under Configure Codex → "Sort Talents by Tier".
* Fixed — **a career or specialization added after character creation granted none of its career skills**. A character who bought Soresu Defender still paid non-career prices for Lightsaber. The career skills a career or specialization grants are carried by an Active Effect on the item, and that effect was only ever filled in by the OggDude importer or by opening and saving the item's own sheet — so a copy dropped from any other compendium arrived with its career skills listed on it and nothing to apply them. Careers and specializations now build that grant from their own data whenever they are created, dropped or saved.
  * **Careers and specializations already on your characters are repaired automatically** the next time the system updates. To fix them now, as a GM run `await game.starwarsffg.repairCareerSkillEffects()` in the console; add `{dryRun: true}` first to see what it would change.

`2.1.2`
Bug fixes for `2.1.1`, mostly around talents, Edit Mode and the Codex II vehicle sheet.

* Fixed — **duplicating an imported adversary wiped its skill ranks** ([#62](https://github.com/YeNov/StarWarsFFG/issues/62)). A copy made from the sidebar loses the original's import id on purpose, and the system read that as "a blank actor" and overwrote the whole skill list with the world's skill theme, which is rank 0 throughout. An actor is now only given the theme's skills when it is created with the system's untouched default list, so nothing that already has ranks — a duplicate, an import, a compendium copy — can be overwritten.
  * **Copies made before this fix are not repaired**, because the ranks are gone from them. Duplicate the intact original again.
  * On a world using an alternate skill list (Genesys, Terrinoth, and so on), a newly created actor now actually stores that list's skills. It has been showing them all along, but had the stock Star Wars ones underneath.
* Fixed — **a talent granted as a standalone item did nothing**. Its modifiers (Skilled Jockey's removed setback, say) applied only when the talent was bought from a specialization tree, so adversaries — which have no trees — never got them. Talents added from now on work whether dropped individually or embedded by the adversary importer.
  * A ranked talent now grants its modifier once per rank, and follows the rank up or down as it changes. Clearing the rank box no longer wipes the modifier.
  * **Talents already on an actor need one repair pass.** As a GM, reload and run `await game.starwarsffg.repairModifierEffects()` in the console; add `{dryRun: true}` first to see what it would change — the preview now lists exactly what the real run will touch. The sweep includes talent copies owned by unlinked tokens on existing scenes, and never rewrites an effect you edited yourself.
* Fixed — **an item edited by one person stayed at its old values on everybody else's screen** until they reloaded. If a player changed a weapon's damage, the GM's open character sheet — and their copy of that weapon's sheet — kept showing the previous number. Other people's sheets now refresh as the change arrives, while the person actually typing is still left undisturbed.
* Fixed — **an item made while you had the world open in two windows got each of its effects twice**, so a talent granted double its modifier and a piece of gear counted its encumbrance twice. An item's effects are now built into the item as it is created, instead of being added straight afterwards by every window you had open.
  * **Items made this way before the fix keep their duplicates.** Open the item's Effects tab and delete the extra copy, or delete and re-add the item.
* Fixed — **an adversary imported with a ranked talent got rank 1**. "Grit 3" in the source data was read but never written, so the talent arrived at whatever rank the compendium copy had.
* Fixed — **installing a ship attachment charged its hard points twice on the Codex II vehicle sheet**. A 2/5 ship fitted with a 2-HP attachment read 4/3: the cost was added to the used count and subtracted from the rating at the same time. The readout now shows hard points used of the hull's own rating, and the rating is what the field edits.
  * An attachment that grants hard points now raises the rating, and one whose cost you wrote as a modifier row is still counted — previously only the attachment's own generated effect was recognised.
* Fixed — **a Codex vehicle sheet that hit malformed data could zero the ship's hull and shield ratings**. The fallback view showed blank ratings, and closing the sheet in Edit Mode wrote those blanks back over the stored stats.
* Fixed — **vehicle shield zones on the Codex II sheets**. On a ship whose shields were boosted by an attachment, “+” moved a zone by two and “−” did nothing. Zones now read *current of rating* like Speed and step freely in either direction, so points can be shifted between them.
* Fixed — **stats boosted by an active effect crept upward every time an actor sheet was saved**. The boosted value was written back as the stored one and the effect then added its bonus again on top.
* Fixed — **granting XP could leave a character with every Active Effect switched off for everyone**. If the grant failed part-way — from the group manager or by buying an item on the sheet — the effects it had suspended were never switched back on, and characteristics, soak and defence stayed collapsed to their base values.
* Fixed — **reloading while Edit Mode was enabled brought Active Effects back without locking the source fields**. The editing player could change a field, but the sheet mistook that value for an effect override and silently discarded it. Effects now remain suspended for that player until Edit Mode is turned off, and another GM can turn it off without leaving client-local effects stuck disabled.
  * Edit Mode no longer hides the actor's conditions: status icons stay on the token and in the tracker while you edit, and only the stat bonuses are held back. Its dice-pool tooltips no longer list bonuses that the pool is not getting.
  * Turning it on for an actor no longer suspends effects on that actor's unlinked tokens.
  * Opening Sheet Options for an unrelated setting no longer takes the editing session away from another GM who is using it.
  * Edit Mode left switched on is now cleared for every actor when the system updates, so an actor somebody forgot to untick does not come back with its bonuses missing.
* Fixed — **system updates within the same minor version ran no migrations**. Every upgrade from one patch release to the next — `2.1.1` to `2.1.2`, say — was treated as no change at all, so any repair tied to it silently never ran.

`2.1.1`
A hotfix for `2.1.0`.

* Fixed — **imported adversaries lost their skill definitions** ([#58](https://github.com/YeNov/StarWarsFFG/issues/58)). Every skill an adversary had no rank in rendered with an empty dice pool and outside any category header. The Adversaries importer writes a skills dictionary holding ranks alone, which `template.json` used to complete when the actor was created; the System Data Models introduced in `2.1.0` store what they are given instead, so each skill's characteristic and category were dropped on the way in.
  * **Adversaries imported before this fix repair themselves.** No re-import, no migration, and tokens already placed on a scene are fine — update the system and reload.
  * The importer now takes its definitions from the active skill theme, so a custom or alternate skill list is honoured, and a theme that has since been uninstalled falls back to the stock list instead of discarding the adversary.

`2.1.0`
The first release of this fork, on top of upstream `2.0.3`. It runs on Foundry V13 and V14, and covers roughly 900 commits across 39 merged pull requests.

**Installing:** this fork shares the `starwarsffg` id with upstream, so it installs over an existing Star Wars FFG install rather than alongside it. Install it from *Setup → Systems → Install System* by pasting the manifest URL, not from the system browser. From this version on, update checks point at this fork instead of upstream.

* Foundry compatibility:
  * Runs on **Foundry V14** (verified 14.364), with V13 as the minimum.
  * The ApplicationV2 port is finished — every V1 compatibility shim has been removed, and dialogs, form applications and sheets are native V2.
* **Breaking — system data is now schema-validated** (`template.json` has been replaced by System Data Models):
  * **For GMs:** no action needed, and nothing is lost. The schema is applied when the client reads a document; the stored data is untouched. A field the schema does not declare simply stops being visible to the system.
  * **For module and macro authors:** ad-hoc `system.*` paths written by a module or macro are **no longer visible to the system** — they are still stored, but sheets and system code read them as `undefined`, and updates to them are dropped from the change set. Use `system.attributes`, which is a freeform bag by design, as the sanctioned extension point.
* New — **Codex II sheets**: an opt-in, bespoke set of actor and item sheets, selected through the *Default Sheet Theme* setting. The stock sheets are untouched unless you pick a Codex theme.
  * **Actors** — character, rival, nemesis, minion and vehicle, plus a separate *Codex II Adversary Sheet* for the character-type actors used to build NPCs. Homestead actors keep the stock sheet.
  * **Items** — bespoke sheets for weapon, armour, gear and talent, for crits, ship weapons, item attachments and ship attachments, and rebuilt talent-tree sheets for force powers, specializations and signature abilities. Ability, obligation, motivation, background and homestead upgrade items use a shared Codex frame. Career, item modifier and species keep the stock sheet.
  * Seven colour schemes — Republic, Empire, Dark, Light, Mercenary, and two Eldritch Horror variants (Scholar and Fate) with per-actor procedural header sigils. The scheme can be set per actor from the header palette menu.
  * Inventory: a **carried** toggle, so items left on a ship or at a base stop counting toward encumbrance, and drag grips to reorder weapon, armour and gear cards within their category.
  * Deleting anything from a Codex sheet now asks for confirmation first, including the bulk *Remove Force Powers* control. Every control has a localized tooltip and an aria-label.
  * Sheets are hardened against third-party UI module CSS, which was rendering some values black-on-black on the darker schemes ([#45](https://github.com/YeNov/StarWarsFFG/issues/45)).
  * Portraits, scroll positions and expanded-card state survive a re-render, and talent and item cards open from local prepared data instead of a document lookup.
* **The PC creation wizard has been rebuilt from the ground up.** The single 1800-line `character-creator.js` is gone, replaced by a `modules/char-creator/` tree that separates the draft store, source loading, purchase calculators, preview and commit path. The old entry point remains as a re-export, so anything referencing `CharacterCreator` still works.
  * Drafts persist, so you can leave the wizard part-way and come back to it.
  * The review tab runs checks before anything is committed, and the commit path retries and reports its result rather than leaving half-built actors behind — including when a player's build is committed through the GM.
  * Covers source selection, starting XP and credits, background, obligation and motivation picks, career and specialization bonus skills, XP spends, inventory and attachments, with a live preview of the resulting character.
  * Characters it creates get linked vision.
* New — **Hyperdrive character import**: imports characters exported from hyperdrivegenerator.com, preserving advances, morality, attachments, Force upgrades, XP accounting, career skills, and equipment and attachment modifiers. Species option skill ranks — the ones a player picks from a species menu, rather than the species' fixed grants — are imported as well.
* New — **adjust a posted roll from chat** (right-click): reroll a die in place, add or remove dice, or add and subtract result symbols. Changes persist for every client.
* New — **automatic adversary difficulty**: when a targeted token has Adversary ranks, the roll dialog shows a Base Pool / Adversary Pool toggle above the dice pool, and the roll button, preview and success chance follow whichever is selected. Manual edits always apply to the base pool, so switching modes never loses them. Governed by the default-on *Enable Adversary Calculation* world setting. Rolls are also forwarded to the GM for logging.
* New — **Crit-Trauma weekly recovery counter** for the Codex sheets: a per-injury tracker for whether this week's healing attempt has been used, driven off a single GM-advanced in-game day. Follows the EotE rules, where Resilience self-healing and Medicine assistance are independent once-per-week-per-injury attempts.
* New — **limited ammo on vehicle weapons**, with a *Use Limited Ammo Quality* world setting that switches the system between manual magazines (the default, entered by hand per item) and magazines driven by the **Limited Ammo** weapon quality. Magazines initialize to the quality's threshold when a weapon first gains it, and an emptied magazine stays empty through later edits.
* New — **talent trees enforce connectivity**: a node can only be bought if it is a root, or adjacent to a learned node through an active link. The Buy control disappears once something is bought, and the `islearned` checkbox is GM-only, closing the path that let a player be charged twice for the same talent.
* New — **character defense is capped at 4** after modifiers, under a default-on setting in Combat Settings.
* Fixes — XP and Active Effects:
  * **Every XP purchase is refundable now**, not just skill ranks and characteristics. Force powers, specializations, talent items and tree nodes all log a purchase id, so the XP log's refund button works against them.
  * A cancelled or failed XP purchase no longer leaves every Active Effect on the actor disabled in the database, which had been silently dropping species, talent and gear characteristic bonuses along with everything derived from them.
  * Gear Active Effects stuck disabled by an interrupted bulk suspend can recover: gear resyncs its effects on the carried toggle, the way weapons and armour already did on equip. Individual modifiers also gained an enabled toggle.
  * Buying an item no longer suspends every Active Effect on the actor to do it.
  * Weapon quality effects are reconciled against the qualities actually on the item, instead of being patched six different ways by six call sites. This repairs effects that were already wrong, including `NaN` values that silently removed the defence they were meant to grant.
* Fixes — items and qualities:
  * Attachment-granted qualities are no longer counted twice, once through the aggregated rank and once through their own Active Effect.
  * Item sheets show where a quality came from: `(own)` for direct qualities, or the attachment's name for granted ones.
  * Quality pills no longer vanish from a roll when a weapon carries a stale source uuid from being duplicated or imported off another actor.
  * Qualities duplicated in the UI no longer inherit the source quality's OggDude import id.
  * Restricted gear (`rarity.isrestricted`) is shown and honoured again — the flag was reading as false everywhere, which also stopped the character creator filtering restricted items out of shops.
  * Item damage condition (`status`) works again on weapons, armour and ship weapons — a damaged item once more adds its Setback die, and too-damaged gear is blocked from being rolled.
* Fixes — sheets and dialogs:
  * The crew roles dialog works again; under ApplicationV2 no rows rendered and the add button had no handler ([#43](https://github.com/YeNov/StarWarsFFG/issues/43)).
  * The Sources tab is labelled for what it holds. It claimed "Long Description and Sources" everywhere, but only talents declare a long description ([#44](https://github.com/YeNov/StarWarsFFG/issues/44)).
  * Pop-out modifier edits are no longer overwritten by an asynchronous re-render.
  * Ship weapon attack rolls work again — the skill a ship weapon rolls with was not being read.
  * Rival token strain bars display again.
  * The stimpack/medical counter, character bio details (age, build, eyes, gender, hair, height, motivations), obligation and duty lists, vehicle backup hyperdrive, and the talent/force-power/signature-ability tree editor's edit mode all read their stored values again.
  * The Homestead Upgrade sheet works again — its description editor, modifiers tab and price were all inert.
  * Dotted `flags.*` item updates are no longer silently discarded.
  * The pre-V10 wounds/strain (`real_value`) upgrade path no longer discards the value it was meant to recover.
  * Knowledge skills are no longer consumed without adding ranks ([#2239](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2239)).
  * The group manager honours the active-players filter and no longer lists invalid actor types ([#2174](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2174)).
* Actor sheet rendering is faster: item validation hooks moved out of render-time registration, constructor-time flag writes removed, and listeners and context menus registered once instead of per render.

`2.0.3`
* Enhancements:
  * Strain, Hull Trauma, and System Strain can now be set above the threshold on tokens ([#2177](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2177))
* Fixes:
  * Fixes an issue where edit mode can get stuck on and require a reload to fix ([#2202](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2202))
  * "Rival" and "Nemesis" default images are now swapped (to their appropriate setting!)
  * The PC Wizard no longer spams a trillion temporary actors ([#2183](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2183))
  * The PC Wizard now properly sets starting/total XP and generates entries in the XP log ([#2178](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2178))
  * Fix for Talents granting their modifier when dropped onto a Specialization regardless of learned status ([#2203](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2203))
  * Encumbrance threshold now updates when manual edits to Brawn are applied ([#2197](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2197))
  * Re-importing data without also loading skills no longer automatically fails ([#2196](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2196))
  * Vehicle and Force Power sheet content heights have been corrected - they now use all available space instead of including a large amount of deadspace at the bottom ([#2194](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2194))
  * Character sheets have had their main details block slightly rearranged and had the styling slightly improved ([#2187](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2187))
  * Characteristic mods are now properly created when importing items (requires a re-import to apply) ([#2193](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2193))
  * Characteristic-based weapons now get their base damage correct without having to open/close the item sheet ([#2180](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2180))
  * Fix for Armor Soak mods not applying correctly (note that the mods will need to be re-created for the fix to apply) ([#2191](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2191))
  * Fix for weapons not receiving dice modifiers from Modifiers installed on Attachments ([#2179](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2179))
  * Hide tabs on sheets when a player has a limited view to it ([#2161](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2161))
  * The edit button is no longer shown for talents from specializations (which cannot be edited) ([#2143](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2143))
  * Correct opening Talent information for custom Specializations ([#2144](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2144))
  * Update Mod value for Career Skills to be a checkbox ([#2146](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2146))
  * Obligation/Motiviation headers are no longer smushed ([#2192](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2192))
  * Unscoped CSS in the system is now properly scoped to only impact system assets ([#2190](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2190))

`2.0.2`
* Fixes:
  * the PC wizard now works for non-GMs ([#2165](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2165))

`2.0.1`
* Fixes:
  * Correct armor and weapon encumbrance not applying to actors ([#2159](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2159))

`2.0.0`
* Enhancements:
  * Foundry v13 support!
  * Suppressing AE popups from items equipping
  * Weapons now have an ammo option, fantastic for Grenades and Launchers! ([#1984](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1984))
  * Specializations can now be set as universal via their sheets ([#2028](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2028))
  * Item sources can now be added and removed ([#2028](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2028))
  * Item and actor tags can now be viewed, added, and removed ([#2028](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2028))
    * These tags can be used by macros and will be used by the Enhancements module
  * Expanding talents on actor sheets or sending to chat now displays the long description instead of the short ([#2029](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2029))
  * Added "Active Effects" tab to character sheet ([#2060](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2060))
  * Added the ability to export/import XP log ([#2050](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2050))
  * Allow gear to have modifiers which impact actors ([#2058](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2058))
  * Allow setting images for Force Powers and Signature Abilities ([#2076](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2076))
  * Added a player character creation wizard ([#1974](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1974))
  * Added two tours to explain the system - one for basic sheet use and one for Edit Mode ([#1987](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1987))
  * Specialization, force power, and signature ability pages update the color of connections from learned talents/upgrades ([#2064](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2064))
  * Medical item flag, which allows to do less actions in order to use stimpack/droid patch: increases stimpacks usage, decreases the current healing item's quantity, applies proper amount of healing to actor's current wounds) ([#2113](https://github.com/StarWarsFoundryVTT/StarWarsFFG/pull/2113))
* Notes:
  * The OggDude _Character_ Importer has been retired ([#1988](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1988))
    * The _Data_ importer is still supported and is still recommended to import things like species, specializations, and items
* Fixes:
  * Fix armor adjusted values was not considering all modifiers for soak, defence and encumbrance ([#1991](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1991)
  * Fix species talents/abilities being added/removed by each player online leading to duplicates if GM is online. ([#1832](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1832))
  * Fix for defence not applied during combat checks as setback dice ([#2009](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2009)()
  * Fix for defence mods to distinguish between melee and ranged ([#1985](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1985))
  * Fix uncontrolled active effect messing with actor stats while in Edit Mode - disable any change instead of the base stats ([#1976](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1976))
  * Fix for handling wasn't affecting piloting pool ([#1983](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1983))
  * Fix defence and soak is not applying from armour if created within actor sheet ([#2011](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2011))
  * Fix characteristics not applying damage to item
  * Bump dice simulation library version to bring in a fix where two dice faces were wrong
  * Mods and Modifiers can now target custom skills on actors ([#1973](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1973))
  * Imported species now correctly set Encumbrance without having to open/close them ([#1982](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1982))
  * Fix for inability to add a modifier to a talent after creating it, closing the sheet, and re-opening it ([#1972](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1972))
  * Fix vehicle sheets not opening if skill is missing from assigned crew ([#1978](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1978))
  * Max characteristic setting is now properly enforced when manually editing sheets ([#1994](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1994))
  * Purchasing a talent in a specialization now properly activates any modifiers for tha talent
  * Manually adjusting XP can be submitted with the enter key ([#2036](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2036))
  * Fix for AEs on items dragged onto actors being active despite the item not being equipped ([#2037](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2037))
  * Fix for editing specialization top description not showing current text ([#2041](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2041))
  * the OggDude Dataset importer now uses custom default images if images are not provided ([#2044](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2044))
  * Removed the `Stat All` modifier option, which was a union of `Stat`, `Weapon Stat`, `Vehicle Stat`, and `Amor Stat` ([#1986](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1986))
  * Fix universal specializations costing more XP when purchased via drag-and-drop ([#2057](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2057))
  * Moving items from a token to an actor will no longer remove the item from the parent actor of the token ([#2067](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2067))
  * Fix for Force Power upgrades sometimes being purchasable despite not having enough XP ([#2074](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2074))
  * XP granted by species is now removed if the species is removed ([#2083](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2083))
  * Fix various stats on an actor changing when Edit Mode is enabled and >1 person has the sheet open
  * Removing a species now removes associated Abilities
  * Drag-and-dropping a talent onto an actor in Genesys now prompts to spend XP
  * Macros coming from Compendiums will no longer generate an error and fail to copy
  * Drag-and-dropping items from an actor sheet now preserves Foundry-native information ([#2117](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2117))
  * Qualities on attachments are now properly transferred to items when the attachment is drag-and-dropped to an item ([#2125](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/2125))
  * Popped-out elements are no longer set to max height ([#1714](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1714))

`1.910`
* Fixes:
  * Correct XP manual adjustment bug ([#1948](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1948))
  * The chat Dice Roller now works again ([#1951](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1951))
  * Remove sheet v1 for Actors and items, as it's not being supported and can actively that actor/item ([#1950](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1950))
  * The importer now correctly processes Die modifiers, fixing talents (especially on species) ([#1957](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1957))
    * Note that this requires a re-import of the species and talents
  * Imported Species now apply characteristics to Wounds and Strain thresholds without having to open + close them once ([#1955](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1955))
    * Note that this requires a re-import of the species
  * Vehicle sheets no longer break when a crew member has been deleted ([#1959](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1959))
  * Force Dice Boost now accounts for the full Force Rating ([#1949](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1949))
  * OggDude data imports now default to deleting existing compendiums (most updated import logic relies on the compendiums not existing) ([#1964](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1964))
  * Actor sheets should no longer go wild when manually adjusting XP ([#1954](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1954))
  * Fixed a strange bug where XP would sometimes plummet to -20 and total would become null
  * Custom statuses are no longer defined in the _drawbar function (whoops lol)

`1.909`
* Features:
  * New default images have been added for common items and actors!
    * These images have been commissioned specifically for this system
    * Please check out the artists work if you like the icons! `DistraKit` [on Twitter](https://x.com/DistraKit)
  * Stamina bars now indicate when a threshold has been exceeded! ([#1912](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1912))
  * Force Dice can now be added to the Initiative roller ([#1915](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1915))
  * The Dice Pool window now shows likelihood of success for the roll (this is configurable and defaults to only GMs)
  * You can now define additional status effects to apply via the settings menu ([#1941](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1941))
* Fixes:
  * Vehicle stats can now be edited when edit mode is enabled ([#1896](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1896))
  * Removed the Active Effect from XP Adjustments to make them the same as XP Grants ([#1909](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1909))
  * Encumbrance is now properly calculated as Brawn + 5 ([#1921](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1921))
  * Career Skills from imported Careers and Specializations applies without having to open/close item once ([#1903](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1903))
  * Buying a rank in Brawn now properly increases Soak as well ([#1905](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1905))
  * Adding a Mod to an attachment on a Weapon no longer duplicates the mod ([#1838](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1838))
  * Custom skills can now be set as Career Skills by Careers / Specializations ([#1907](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1907))
  * `Skill Force Dice` modifiers now dynamically read the Force Dice pool (they still accept a number, it's just ignored ([#1890](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1890))
  * GMs granting XP no longer sends available XP plummeting like the younglings who trusted Anakin ([#1899](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1899))
  * Fix for dragging talent onto Specialization not properly persisting the Ranked property ([#1938](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1938))
  * Further improved migration of worlds made before 1.907

`1.908`
* Fixes:
  * Correct several bugs in the world migration code for `1.907`

`1.907`
* Features:
  *  [Active Effects](https://foundryvtt.com/article/active-effects/) have been implemented. This means it's now possible to make changes to actors with status effects - [even custom ones](https://github.com/StarWarsFoundryVTT/StarWarsFFG/wiki/Creating-New-Statuses)!
  * New built-in status effects for single-use boost/setback dice, staggered, disoriented, and staggered
  * End-to-end tests for new functionality are in place. Hopefully, this will reduce bugs going forward ([#1837](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1837))
  * Add Force Power Roll button ([#1827](http://overlord.wrycu.com:12121/game))
  * Added support for universal specializations (requires a re-import of the data) ([#1778](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1778))
  * Noted that Oggdude _character_ importer is deprecated and is likely to result in stat mismatches
  * Career skills now have first-class support and can be set without using modifiers! ([#1861](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1861))
  * some XP purchases made going forward can be refunded ([#1809](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1809))
* Fixes:
  * Talent modifiers on specializations are now properly cleaned up when a new talent overrides an old one
  * Force powers, signature abilities, and specializations now use a unified UI to editing upgrades/talents on their sheets ([#1828](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1828))
  * Dragging a talent onto a specialization now properly copies the state of forceTalent, conflictTalent, and Ranks ([#1805](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1805))
  * Modifier options are now unified: the same options are presented, regardless of actor, mod, or attachment type ([#1800](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1800))
  * Vehicle images are now properly capped at 200 px high ([#1807](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1807))
  * The custom combat tracker now supports using the `secret` token disposition ([#1813](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1813))
  * It's now possible to remove an actor from the custom combat tracker even if no slots have been claimed this round
  * Corrected translations not occurring for Initiative mode and group manager PC list mode ([#1814](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1814))
  * Corrected default item names when created in actors ([#1815](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1815))
  * The crew role update button is now localized ([#1822](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1822))
  * The Popout modifier window now has a scrollbar! You can now see the giant modifier list directly on force powers ([#1824](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1824))
  * Fix for talent send-to-chat not working if the talent came from a specialization ([#1819](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1819))
  * Update "Not enough XP" language to be more generic ([#1820](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1820))
  * A limited subset of qualities now have dice mods created upon import ([#1836](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1836))
  * Actors who roll a `0` for initiative no longer continue to show a prompt to roll initiative ([#1865](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1865))
  * Fix for removing actor before combat starts - the slot is no longer retained as a generic slot and is deleted ([#1864](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1864))
  * Prevent duplicate Hook activation on Actor sheets ([#1818](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1818))

`1.906`
* Features:
  * Compendiums have been migrated back to world compendiums (from system compendiums) ([#1794](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1794))
    * This means they will not be deleted every update _after this one_
    * Once again: **THIS UPDATE WILL DELETE ALL SYSTEM COMPENDIUMS**
  * Attachments now actually work! ([#1215](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1215), [#1768](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1768))
  * Item qualities, upgrades, etc now use tooltips instead of a fake item window when sent to chat
  * You can now adjust token wounds above the threshold ([#1769](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1769))
  * Token bars now display wounds above threshold and most colors are configurable ([#1769](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1769))
  * You can now kill a minion or minion group directly from their sheet with a single click! ([#1744](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1744))
  * Add derived stats of strainOverThreshold, woundsOverThreshold, hullOverThreshold, and systemStrainOverThreshold to actors (for things like Bar Brawl) ([#1781](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1781))
  * You can now provide a reason for manual XP adjustments ([#1630](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1630))
  * Users with limited view access on Nemesis actors can now view the bio. (GMs can hide content by using the `secret` block in the Bio) ([#1774](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1774))
* Fixes:
  * Remove usage of deprecated `math.clamped` in favor of `math.clamp`
  * Fix skill roll sometimes showing a pool of only 2 difficulty when clicked ([#1763](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1763))
  * XP Spending now uses a generic symbol instead of a dollar sign ([#1732](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1732))
  * Fix for skill-roll macros not being created on drag-and-drop into macro hotbar ([#1786](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1786))
  * Prevent abilities on species from duplicating when the importer is run more than once ([#1721](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1721))
  * Do not import item name in the description of the item ([#1795](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1795))
  * Do not include base mods in weapon description when running the importer ([#1795](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1795))
  * Unranked unique mods are now properly imported without ranks ([#1795](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1795))
  * Correct talent ownership bug ([#1773](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1773))
  * Show error if a non-custom skill is removed from actor ([#1571](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1571))
  * Update wording of `Dice Theme` setting to more accurately reflect what it changes ([#1795](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1795))

`1.905`
* Fixes
  * Hotfix for inability to roll dice with modifiers (e.g. critical injuries)

`1.904`
* Features:
  * Optionally include GM Characters in the Group Manager ([#1680](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1680))
  * Add EditorConfig settings
  * Add basic Eslint config
  * Alphabetize species, careers, specializations, signature abilities, and force powers on actor sheets ([#1723](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1723))
  * A notification will be generated if all system compendiums are empty ([#1693](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1693))
  * The importer now has a "select all" so you don't have to click each item individually ([#1724](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1724))
  * Add long description for talents and move sources out of description for all items ([#1640](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1640))
  * Weapon "special" field moved to the configuration tab ([#1715](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1715))
* Fixes:
  * Apply Force Powers upgrades to character ([#1542](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1542))
  * Imported skill modifiers have better formatted attributes key names ([#1663](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1663))
  * Updated Spanish localizations
  * Updated French localizations
  * Retain token settings when copying actors ([#1673](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1673))
  * Non FFG Dice rolls with multiple terms are accepted again ([#1664](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1664))
  * Escape menu toggles in the normal way again ([#1670](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1670))
  * Force Power: Empty mod list doesn't reset basic force power anymore ([#1669](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1669))
  * Updating a talent from a specialization tree updates the tree ([#1643](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1643))
  * Force Power: Import basic force power mods ([#1686](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1686))
  * Get embedded item data from `system` variable instead of root
  * Use correct type when importing a Force Boost mods ([#1687](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1687))
  * Item attachments' mods use parent item mod type when present ([#1624](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1624))
  * Talent cost set when preparing tree instead of template ([#1704](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1704))
  * Qualities are linked to parent item ([#1612](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1612))
  * Assign correct modifiers type to armor: "armour" instead of "armor" ([#1697](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1697))
  * Remove Destiny Tracker hardcoded size, allowing it to grow and shrink when font size is changed ([#1688](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1688))
  * Assign correct modifiers type to armor: "armour" instead of "armor" ([#1697](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1697))
  * Skill purchases on actors now work via the dollar sign again ([#1713](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1713))
  * Use defense when building pool bug ([#1603](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1603))
  * Allow to set challenge dices when create a dice pool.
  * Allow zero as a valid value when updating vehicle stats ([#1717](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1717))
  * Replace deprecated Document.createDocuments calls with Document() constructor ([#1683](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1683))
  * Problem with Destiny Roll ([#1730](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1730))
  * Show removed setback dice icons and optionnally remove them from all rolls ([#1720](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1720))
  * Problem with rolling of standard dice ([#1731](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1731))
  * Allow weapon status check for dice roll also for shipweapon
  * Blind GM rolls are now properly hidden from players ([#1712](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1712))
  * Properly use Genesys story points when the theme is set to Genesys ([#1711](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1711))
  * Stop using deprecated `select` Handlebars helper ([#1632](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1632))
    * Note that the same _code_ is in use, it is just no longer using the built-in (and deprecated) version
  * Correctly show claimed slot combatants in combat tracker ([#1703](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1703))
  * Combat tracker no longer spawns infinite combatants under certain conditions ([#1733](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1733))

`1.903`
* Features:
  * Updated "item cards" to match the Mandar theme
    * This change includes many minor improvements to the cards, such as showing damage on weapons and purchased talents on specializations
  * Generic slot combat tracker: The action to take when removing a combatant is now configurable. This is in place of the previously-confusing (and quite annoying) behavior where you had to claim a slot in order to remove a combatant
  * Dragging-and-dropping items on actors now prompts for spending XP to purchase that item ([#1588](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1588))
  * XP spending now consistently uses a dollar sign to trigger spending instead of the various methods it previously used ([#1629](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1629))
  * Settings have been refactored to be more organized and easier to navigate ([#1639](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1639))
  * Destiny point flipping is now themed ([#1658](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1658)
  * Set default token settings when creating new actor ([#1652](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1652)))
* Fixes:
  * Includes species characteristics bonus when calculating characteristic upgrade cost ([#1638](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1638))
  * Specializations: Talents are now correctly looked up in compendium ([#1642](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1642)))
  * Generic slot combat tracker: Removed "unused" slot checking (on combatant defeat) as they would sometimes lead to actors being unable to act
  * Weapon `special` text now properly renders dice icons ([#1625](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1625))
  * Species without ability don't cause an error preventing their talents from being loaded anymor ([1641](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1641)))
  * Specializations: Embedded talents are now correctly linked to their compendium ([#1650](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1650)))
  * Vehicle `Pilot` role now works for Genesys ([#1597](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1597))

`1.902`
* Features:
  * Modified the Specialization sheet; moved the XP cost off of the talents, changed the appearance of talent connections, and improved how the sheet scales when the window is resized.
  * Increased the default size of the popout editor (e.g., used for editing the description of a Specialization)
  * Purchase improvements
    * Grouped specializations in selection popup by in and out of career
    * Grouped force powers in selection popup  by required force rating
    * Spending XP now whispers the GM to notify them (this can be disabled in the system settings)
  * Manual XP adjustments now result in an entry in the XP log
  * Max characteristic and skill ranks are now configurable ([#1532](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1532))
* Fixes:
  * Removed the "purchase" context menu option when editing a Specialization that is not attached to a character
  * Improves nested tag formatting (e.g., allows for strings like `[B]Average ([di][di]) Skill[b]` to properly render)
  * Purchasing force powers now looks at the correct attribute (it should no longer claim you are not strong enough in the force for powers!) ([#1584](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1584))
  * Vehicle weapon images now have a max width of 500px (up from 130px) ([#1576](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1576))
  * Fixed talent descriptions not showing up on specializations after being dragged-and-dropped ([#1573](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1573))
  * Fixed destiny pool roll not populating in tracker ([#1592](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1592))
  * Specializations no longer take forever to open ([#1593](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1593))
  * SWA import now properly imports ranked talents ([#1572](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1572))
  * SWA import no longer improperly matches the wrong talents in rare occasions
  * Characteristic XP cost is now calculated excluding any boosts from modifiers ([#1594](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1594))

`1.901`
* Features:
  * Added a sheet option to disable Force Pool on Rival and Nemesis actor sheets ([#1502](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1502))
  * The importer will no longer include every source as a header element, making it easier to read
* Fixes:
  * Fixed a bug where item qualities sometimes showed "you do not have permission to view this item" for non-GMs ([#1552](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1552))
  * Fixed changing skill characteristics not working ([#1550](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1550))
  * Skill descriptions are now properly imported ([#1551](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1551))
  * Talents from species no longer multiply ranks when combined with purchased talents ([#1540](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1540))
  * Fixed a bug where some text disappeared from descriptions ([#1559](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1559))
  * Fixed a bug where paragraph tags did not properly result in new lines
  * Creating combat via the group manager now works again ([#1545](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1545))
  * Removing initiative slots from combat now works ([#1545](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1545))
  * Soak can now go below the Brawn value if auto-calculation is turned off ([#1371](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1371))
  * Imported Vehicle improvements ([#1537](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1537)):
    * Navicomputer is now imported
    * Hyperdrive primary is set to null if no hyperdrive is installed
    * Hyperdrive secondary is imported (and set to null if no hyperdrive is installed)
  * `system.json` no longer generates warnings ([#1538](https://github.com/StarWarsFoundryVTT/StarWarsFFG/issues/1538))
  * Weapon-on-actor macros now work with the Enhancements module animations ([enhancements module #202](https://github.com/wrycu/StarWarsFFG-Enhancements/issues/202))

`1.900`
* Features:
  * Support for FoundryVTT v12
    * Compendiums are now system defined. This means they cannot be deleted, but was required for the v12 migration
  * **Characters / Nemesis / Rivals / Minions**
    * All actor sheets now default to v2 (they can still be manually changed back to v1)
    * v2 sheets: Critical injuries are now in a dedicated tab
    * Characters: Players can now buy levels in characteristics by clicking the characteristic name
    * Characters: XP available/total moved to XP log tab
    * Characters with v2 sheets: Obligation / morality / conflict moved to a dedicated tab
    * Nemesis / Rivals / Minions: Abilities created during the SWA import process are now created as "Ability" items instead of populating in the biography section
  * **Vehicles**
    * Overall tab layout updated
    * Vehicles can now be classified as "space" or "not space"
      * This data is automatically included when the importer is run
    * A single, dedicated "pilot" role was created which selects the appropriate skill based on how the vehicle is classified ("space" or "not space")
    * You can now roll a vehicle weapon using a crew member from that weapon
    * Crew selection is now a multi-select dropdown instead of requiring you to drag-and-drop the same actor multiple times
    * Dragging crew onto vehicles now prompts for the initial role selection, instead of assigning "(none)"
    * Defense silhouettes are now customizable
      * This data is automatically included when the importer is run
  * **Items**
    * All item sheets now default to v2 (they can still be manually changed back to v1)
    * Signature abilities can now have required specialization upgrades defined
      * This data is automatically included when the importer is run
      * If defined on a signature ability, attempting to purchasing it checks if the required specialization upgrades are purchased
    * Purchasing Force Powers now checks the required force rating
    * Species can now have starting XP defined
      * This data is automatically included when the importer is run
      * Dragging a species onto a player character grants the starting XP
    * Species can now include abilities to grant the actor they are added to
      * This data is automatically included when the importer is run
    * Obligations and duties may now have notes set on them
      * This data is automatically included when the character importer is run
  * **Combat**
    * The target's defense dice are now added if you target it (this is configurable per-client)
  * **Importer-specific changes**
    * The importer now includes categories from the source dataset intended for programmatic interpretation, e.g. the Holdout Blaster is tagged with "Blaster Pistol", "Holdout blaster", "Blaster", "Pistol", "Ranged"
* Fixes:
  * **Characters / Nemesis / Rivals / Minions**
    * Corrected tooltip for equipped/unequipped gear (and localized it)
    * Fixed a bug where talents displayed blank
    * Fixed a bug where attempting to view a talent on a specialization tree did not open anything
    * Swapped "melee" and "ranged" defense to match the printed books
    * Nemesis / Rivals / Minions: Removed ability to buy skill ranks
    * Characters: Added a check for sufficient XP for purchasing Signature Abilities and Force powers
    * Characters: The buy talent button on specializations no longer disappears when buying >1 talent at a time
    * Characters: "Fix" purchasing skills at the bottom of the skill list by adding a dedicated purchase button
    * Characters: The XP log no longer shows an edit button, as it is currently read only
    * Characters: Fixed a bug where talents directly granted to an actor (i.e. not via a specialization) did not appear on the first opening of the character sheet each load
    * Minions: Show "group skill" instead of "career skill"
  * **Vehicles**
    * Vehicle mods are now imported as the correct type (ship mods)
  * **Items**
    * Sending a signature ability to chat now includes purchased upgrades
    * Fix overflowing "special" field on weapons in Mandar theme
    * Correct default Signature ability height so the bottom isn't ever-so-slightly cut off
    * The "talent" tab on species items now uses the talent icon instead of the configure icon
    * The "item modifier" item type has had the description height corrected
  * **Combat**
    * Fixed double-slot-claim bug in the combat tracker
    * Fixed a bug preventing removing combatants from combat
    * Fixed a bug  where removing a combatant would un-claim another slot
    * Fixed a bug where removing a combatant from the canvas would not properly update the tracker
  * **Importer**:
    * Career data (signature abilities, specializations) is now properly set when the OggDude importer is run with existing compendiums
    * Re-running the importer no longer duplicates weapons on vehicles
    * Vehicle images are now imported when "vehicles" are imported
  * **Misc**
    * Granting XP to the entire group now updates the XP logs for those players (previously, only single-actor grants updated the log)

`1.809`
* Features:
  * You can now (optionally) spend XP! See [the wiki](https://github.com/StarWarsFoundryVTT/StarWarsFFG/wiki/new%E2%80%90features%E2%80%90v1.809#xp-spending) for more info
  * Added actor types for Nemesis and Rival
  * Weapons can now have stat mods (permitting setting e.g. the `defensive` quality)
  * Initiative rolls can be upgraded
  * Actor dice pools now show fixed results
  * `Remove setback dice` is now shown on crew dice pools
  * Wounds and stats are set as the default stats for tokens
  * Gear, weapons, and armor can now hide the `price` and `rarity` fields (via sheet options)
  * Macros are now created with the image of the item and can be created to display items
  * Specializations and signature abilities can be associated with careers (see "new importer features" below)
  * Signature abilities now have a base cost (see "new importer features" below)
  * Species can now include talents (see "new importer features" below)
  * New importer features:
    * Species talents are now set
    * Career specializations and signature abilities are now imported
    * Signature ability base cost is imported
    * Force power base cost and minimum force rating is imported
    * SWA importer imports actors as Nemesis/Rival/Minion as appropriate
* Fixes:
  * Corrected dice images for Genesys not properly embedded in Journals
  * CSS:
    * Reworked scroll heights for most sheets
    * Reworked name centering for most sheets
    * Fixed giant dice in expanded roll card in the Mandar theme. Again.
  * Importer improvements:
    * Ship attachments are now set to the correct item type
    * Misc qualities on weapons/armor are now imported properly
  * Improved GM detection for combat events
  * Fixed expanding items with `null` item qualities (e.g. expanding a weapon on an actor sheet)
  * Fixed viewing item qualities with HTML elements in them
  * Fix for non-GMs being unable to open some item qualities
  * Fix for drag-and-drop items from compendiums not working until the item sheet was opened at least once
  * Fixed a bug for adversary levels above 5 not showing up
