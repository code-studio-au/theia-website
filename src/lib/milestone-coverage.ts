import story from '../data/story-progress.json' with { type: 'json' };
import implementation from '../data/implementation-progress.json' with { type: 'json' };

export interface Count { done: number; total: number; unit: string }
export type Milestone = 'Alpha' | 'Beta' | 'Release';
export type StageCoverage = Record<Milestone, Count | null>;
interface Evidence { evidenced: number; total: number }
export interface Review { completedGates: number; checks: Record<Milestone, Evidence | null> }

export function acceptanceScore(checks: Evidence | null, accepted: boolean) {
  if (accepted) return { value: 100, count: 'Accepted', unit: null, detail: 'Criteria met' };
  if (checks === null) return null;
  const { evidenced, total } = checks;
  const value = percent(evidenced, total);
  const count = `${evidenced} of ${total}`;
  return { value, count, unit: 'checks', detail: `${count} checks recorded (provisional)` };
}

export function percent(done: number, total: number) {
  if (!Number.isInteger(done) || !Number.isInteger(total) || total < 1 || done < 0 || done > total) {
    throw new Error(`Invalid progress count ${done} of ${total}`);
  }
  return Math.round(100 * done / total);
}

const { summary, campaignInventory: inventory } = story;
const { localCampaign: local } = implementation;
const humans = Number(story.races.find(([, name]) => name === 'Humans')![2]);
const count = (done: number, total: number, unit: string): Count => ({ done, total, unit });

// The story snapshot counts first drafts. The same homeland set serves both later milestones.
export function narrativeCoverage(metric: { label: string; done: number | null; total: number | null }): StageCoverage {
  const documents = (unit: string) => metric.done === null || metric.total === null
    ? null : count(metric.done, metric.total, unit);
  const common = (Alpha: Count | null, later: Count | null) => ({ Alpha, Beta: later, Release: later });
  switch (metric.label) {
    case 'World history & lore': {
      const topics = documents('foundational topics documented');
      return common(topics, topics);
    }
    case 'Racial campaigns':
      return {
        Alpha: count(1, 1, 'Human route through level 20. The creator approved the 21 required quests through Tidehold for Alpha narrative. Continuous client play remains open.'),
        Beta: documents(`racial routes outlined through level 40. The Human review traced ${inventory.humanPrerequisiteLinks} prerequisite links across ${inventory.humanReferencesThrough40} entries.`),
        Release: documents('racial routes outlined through level 80'),
      };
    case 'Homeland quest authoring':
    case 'Homeland dialogue authoring': {
      const quests = metric.label === 'Homeland quest authoring';
      const unit = quests ? 'quest drafts' : 'first-pass dialogue scripts';
      const drafts = quests ? inventory.humanQuestDrafts : inventory.humanDialogueDrafts;
      return common(count(drafts, humans, 'Human ' + unit), documents('homeland ' + unit));
    }
    case 'Named quest NPC development':
      return common(count(inventory.humanProfiles, inventory.humanContacts, 'Human homeland contacts with profiles'),
        documents('named homeland contacts with profiles'));
    case 'Zone design':
      return common(count(inventory.humanZonePlans, inventory.humanHomelands, 'Human homeland plans'),
        documents('homeland zone plans'));
    case 'Shared campaign':
      return {
        Alpha: count(inventory.handoffDrafts, inventory.handoffQuests, 'Tidehold transition quests outlined'),
        Beta: count(inventory.sharedDraftsThrough40, inventory.sharedThrough40, 'shared quest references drafted through level 40'),
        Release: documents('shared quest references drafted through level 80'),
      };
    default: throw new Error('Missing narrative coverage for ' + metric.label);
  }
}

// The Covenant inventory already includes the shared level 20–40 references.
// Count only additional Dominion concepts, then add the shared level 40–80 references once.
const through40 = summary.homelandQuestConcepts + inventory.covenantThrough40 + inventory.dominionAdditionalThrough40;
const through80 = through40 + summary.sharedQuestConcepts - inventory.sharedThrough40;

export function implementationCoverage({ label, coverage: Alpha }: { label: string; coverage: Count }): StageCoverage {
  const campaign = (done: number, action: string) => ({
    Alpha,
    Beta: count(done, through40, 'identified campaign quests ' + action + ' through level 40'),
    Release: count(done, through80, 'identified campaign quests ' + action + ' through level 80'),
  });
  const shared = (later: Count | null) => ({ Alpha, Beta: later, Release: later });
  switch (label) {
    case 'World population':
      return shared(count(local.populatedHomelands, summary.homelandZones, 'homeland settings with a populated hub'));
    case 'Quest engine & content':
      return campaign(local.boundQuests, 'in the journal');
    case 'NPCs & dialogue':
      return shared(count(local.homelandContactAssignments, 2 * summary.homelandQuestConcepts,
        'homeland offer and turn-in roles placed with dialogue'));
    case 'Combat & character systems':
      return {
        Alpha,
        Beta: count(Alpha.done, 40 - 1, `level gains demonstrated from 1 to 40. Solo runs verified ${local.routesThrough20} of ${summary.races} races to level 20 and ${local.routesThrough40} of ${summary.races} through level 40.`),
        Release: count(Alpha.done, 80 - 1, 'level gains demonstrated from 1 to 80'),
      };
    case 'Multiplayer & persistence':
      return campaign(local.savedInBothRuns, 'restored after restart');
    case 'Zone editor & authoring':
      return shared(count(local.exportedHomelands, summary.homelandZones, 'homeland settings in the export'));
    case 'Client, interface & launcher':
      return shared(null);
    case 'Playtesting & release readiness':
      return campaign(local.completedInBothRuns, 'completed in both simulations');
    default: throw new Error('Missing implementation coverage for ' + label);
  }
}
