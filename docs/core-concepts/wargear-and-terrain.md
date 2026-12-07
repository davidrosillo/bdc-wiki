---
sidebar_position: 3
title: Wargear & Terrain
---

## Wargear

Every fighter can be equipped with wargear, which is divided into four types: melee weapons, ranged weapons, armour and items.

### Carrying Limit

A fighter can be equipped with up to **2 melee weapons, 1 ranged weapon, 1 set of armour and 2 items**.

- **1st Melee Weapon**
- **2nd Melee Weapon**
- **Ranged Weapon**
- **Armour**
- **1st Item**
- **2nd Item**

---


![Wargear carrying limit diagram](/img/diagrams/carrying-limit.png)

## Weapons

Every weapon has a profile which details its values and weapon traits. Examples of some melee weapons and ranged weapons are shown below:

### Melee Weapons

| Name | Attacks | Rend | Damage | Critical Damage | Weapon Traits | Silver |
| :--- | :---: | :---: | :---: | :---: | :--- | :---: |
| Club | 3 | - | 1 | d3 | [[Bludgeon](/docs/battles/weapon-traits-and-templates#bludgeon)](/docs/battles/weapon-traits-and-templates#bludgeon), [[Off-hand](/docs/battles/weapon-traits-and-templates#off-hand)](/docs/battles/weapon-traits-and-templates#off-hand) | 14s |
| Dagger | 3 | - | 1 | d3 | [Off-hand](/docs/battles/weapon-traits-and-templates#off-hand) | 10s |
| Sword | 3 | - | 1 | d3 | [[Guard](/docs/battles/weapon-traits-and-templates#guard)](/docs/battles/weapon-traits-and-templates#guard), [Off-hand](/docs/battles/weapon-traits-and-templates#off-hand) | 18s |

### Ranged Weapons

| Name | Range | Attacks | Rend | Damage | Critical Damage | Weapon Traits | Silver |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| Hand Crossbow | 12" | 1 | - | 1 | d6 | [[Reload](/docs/battles/weapon-traits-and-templates#reload)](/docs/battles/weapon-traits-and-templates#reload) | 16s |
| Longbow | 28" | 1 | -1 | d3 | d6 | [[Heavy](/docs/battles/weapon-traits-and-templates#heavy)](/docs/battles/weapon-traits-and-templates#heavy), [[Two-handed](/docs/battles/weapon-traits-and-templates#two-handed)](/docs/battles/weapon-traits-and-templates#two-handed) | 26s |
| Long Rifle | 30" | 1 | -2 | 2 | d6+2 | [Heavy](/docs/battles/weapon-traits-and-templates#heavy), [[Misfire](/docs/battles/weapon-traits-and-templates#misfire)](/docs/battles/weapon-traits-and-templates#misfire), [Two-handed](/docs/battles/weapon-traits-and-templates#two-handed), [[Unwieldy](/docs/battles/weapon-traits-and-templates#unwieldy)](/docs/battles/weapon-traits-and-templates#unwieldy) | 90s |

---

## Weapon Values

### Range

Melee weapons do not have a Range value, but ranged weapons do. A weapon’s Range value determines the maximum distance in inches a target can be from the attacking fighter.

### Attacks

A weapon’s Attacks value determines how many dice are rolled each time the weapon is used for an attack. For melee weapons, this represents each swing and is usually 3. For ranged weapons, this represents a shot of ammunition and is usually 1.

### Rend

A weapon’s Rend value represents how efficiently the weapon can pierce armour. The value is negative and modifies armour rolls made for the target of an attack.

#### Improving and Worsening Rend

If a rule states the Rend value is improved by 1, the negative number is increased by the amount (eg. `-1` becomes `-2`). Likewise if it is worsened by 1, the negative number is decreased by the amount (eg. `-2` becomes `-1`).

#### Rend Values of ‘-’

A Rend value of ‘-’ means it does not modify armour rolls. It can still be improved (eg. improving it by 1 would mean it becomes `-1`). Rend values of ‘-’ cannot be worsened further.

### Damage and Critical Damage

The Damage value of a weapon determines how many points of life a fighter loses when they are hit with the weapon. As detailed later in the rules, attacks may score critical hits, in which case the Critical Damage value is used instead.

### Weapon Traits

Weapons can have 1 or more weapon traits. For example the Club has the Bludgeon and Off-hand weapon traits. You can find the full rules for all the different weapon traits.

### Weapon Trait Reminders

On pages with weapons, there will usually be a box of Weapon Trait Reminders. These are not the full rules, but instead a shorthand reminder of how the rule works. For example:

:::info[Weapon Trait Reminders]
See the full rules.

| Trait | Reminder |
| :--- | :--- |
| **[Bludgeon](/docs/battles/weapon-traits-and-templates#bludgeon)** | Critical hits deal 1 damage when saved |
| **[Guard](/docs/battles/weapon-traits-and-templates#guard)** | 1 miss can parry a hit |
| **[Off-hand](/docs/battles/weapon-traits-and-templates#off-hand)** | 1 attack |
:::

### Silver

Every weapon has a cost, which is how much silver must be spent to equip a fighter in a warband with it. Silver is shortened to 's', for example 20 silver is '20s'.

---

## Armour

Fighters can be equipped with 1 set of armour. Armour replaces a fighter’s Armour value with a new Armour value. Armour may also have one or more special rules, and some of these are negative (for example, fighters in full-plate cannot be equipped with most ranged weapons). Armour has a silver cost in the same manner as a weapon.

Here are some example pieces of armour:

### Cuirass

*Armour value 5+, 20 silver*

### Full-Plate

*Armour value 4+, 40 silver*

Fighters equipped with this armour cannot be equipped with two-handed ranged weapons with the exception of a [Brace](/docs/battles/weapon-traits-and-templates#brace) of Pistols.

---

## Items

Lastly, fighters can be equipped with up to 2 items. These range from shields, to potions, bombs and all sorts of other esoteric equipment. Every item has one or more special rules and a cost in silver.

Here are common items used as an example:

### Grimoire

*Item, Rare: 0-1, 15 silver*

Once per battle, after this fighter has made a casting roll, you can re-roll the casting roll.

### Guild Banner

*Held Item, Rare: 0-1, 25 silver*

While this fighter is on the battlefield, you can re-roll flee tests.

You can re-roll [Willpower tests](/docs/core-concepts/fighter-scrolls-and-values#willpower) made by friendly fighters while they are within 12" of this fighter and this fighter is visible to them.

### Shield

*Held Item, 10 silver*

Improve this fighter's Armour value by 1, to a maximum of 2+. (For example, 6+ becomes 5+).

### Held Items

Some items have the **Held Item** keyword (eg. Shields). These items count towards the number of melee weapons a fighter can be equipped with instead of the number of items. In addition, they have the following rule:

**Two-Handed Weapons and Held Items:** A fighter cannot be equipped with a held item and a two-handed weapon, unless the weapon is a polearm, (eg. a Spear and Shield).

---

## Terrain

The battlefield will be populated with various different terrain features, such as ruined buildings, low walls and statues.

The different parts of each terrain feature are categorised into different types of terrain as detailed on this page.

When the players set up the battlefield, it is recommended they discuss each terrain feature to clarify the types of terrain it has.

The types of terrain are: low terrain, high terrain, platforms, ladders, windows and doors. In addition, players can agree for certain parts of terrain features to be deadly terrain or impassable terrain.

### Low Terrain

*Eg. Rubble, Low Walls, Fences*

Any part of a terrain feature less than 1.5" tall is **low terrain**. How fighters move across low terrain is detailed.

### High Terrain

*Eg. High Walls, Sides of a Building*

Any wall 1.5" or greater in height is **high terrain**. High terrain can be climbed.

### Platforms

*Eg. Upper floors*

Any horizontally flat surface on a terrain feature with a surface area larger than 1" by 1" is a **platform**. While a fighter is on a platform, the edge of the miniature’s base can overhang the edge of the platform, but the centre of their base must remain on the platform.

### Falling Off Platforms

When a fighter within ½" of the edge of an open platform (i.e. an edge that is not enclosed by a wall or fence) suffers damage, there is a chance they will fall.

After the action has been resolved, the fighter must pass an [Initiative test](/docs/core-concepts/fighter-scrolls-and-values#initiative) else they are moved off the platform by the shortest route and fall.

This rule does not affect fighters with the Fly keyword.

### Ladders, Windows And Doors

Terrain might have ladders, windows or doors. These each have special rules for moving as covered.

### Deadly Terrain

Spiked walls and fences, bubbling pits of acid and other such unwholesome places are **deadly terrain**. If a fighter moves across or falls onto deadly terrain, they suffer d3 damage.

Players should agree on what terrain constitutes deadly terrain when the battlefield is being set up.

### Impassable Terrain

Sloped rooftops, statues, fountains, sarcophaguses, braziers and trees are examples of **impassable terrain**.

Players should agree on what terrain constitutes impassable terrain when the battlefield is being set up.

Fighters cannot climb impassable terrain. They cannot move across impassable terrain unless they can fly. They cannot end a move on impassable terrain.

If a fighter is moved onto impassable terrain (for example, after falling off a platform). They are moved by the shortest route until they are no longer on it.

### Terrain Bases

Many terrain features come mounted on a base. The base of a terrain feature is treated as the battlefield floor.
