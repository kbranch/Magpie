export const apFlagLookup = {
    'logic': 'logic',
    'goal': 'goal',
    'instrument_count': 'goal',
    'shuffle_nightmare_keys': 'nightmare_keys',
    'shuffle_small_keys': 'dungeon_keys',
    'shuffle_maps': 'shuffle_maps',
    'shuffle_compasses': 'shuffle_compasses',
    'shuffle_stone_beaks': 'dungeon_beaks',
    'shuffle_instruments': 'instruments',
    'tradequest': 'tradequest',
    'rooster': 'rooster',
    'experimental_dungeon_shuffle': 'dungeonshuffle',
    'experimental_entrance_shuffle': 'entranceshuffle',
    'dungeon_shuffle': 'dungeonshuffle',
    'entrance_shuffle': 'entranceshuffle',
    'entrance_rules': 'entrancerules',
    'shuffle_connectors': 'shuffleconnectors',
    'shuffle_start': 'randomstartlocation',
    'shuffle_dungeons': 'dungeonshuffle',
    'shuffle_basic': 'shufflebasic',
    'shuffle_junk': 'shufflejunk',
    'shuffle_annoying': 'shuffleannoying',
    'shuffle_water': 'shufflewater',
    'random_start_location': 'randomstartlocation',
    'hard_mode': 'hardmode',
    'overworld': 'overworld',
    'owlsanity': 'owlstatues',
};
export const apValueLookup = {
    'logic': {
        'normal': '',
    },
    'goal': {
        'instruments': null,
        'specific': null,
    },
    'instrument_count': {
        'random': "8",
        'random-low': "4",
        'random-high': "8",
    },
    'shuffle_nightmare_keys': {
        'original_dungeon': '',
        'own_dungeons': 'keysanity',
        'own_world': 'keysanity',
        'any_world': 'keysanity',
        'different_world': 'keysanity',
    },
    'shuffle_small_keys': {
        'original_dungeon': '',
        'own_dungeons': 'keysanity',
        'own_world': 'keysanity',
        'any_world': 'keysanity',
        'different_world': 'keysanity',
    },
    'shuffle_maps': {
        'original_dungeon': false,
        'own_dungeons': true,
        'own_world': true,
        'any_world': true,
        'different_world': true,
    },
    'shuffle_compasses': {
        'original_dungeon': false,
        'own_dungeons': true,
        'own_world': true,
        'any_world': true,
        'different_world': true,
    },
    'shuffle_stone_beaks': {
        'original_dungeon': '',
        'own_dungeons': 'keysanity',
        'own_world': 'keysanity',
        'any_world': 'keysanity',
        'different_world': 'keysanity',
    },
    'shuffle_instruments': {
        'vanilla': false,
        'original_dungeon': true,
        'own_dungeons': true,
        'own_world': true,
        'any_world': true,
        'different_world': true,
    },
    'overworld': {
        'dungeon_dive': 'dungeondive',
        'open_mabe': 'openmabe',
        'open_beach': 'openbeach',
    },
    'shuffle_start': {
        'limited': true,
        'global': true,
        'disabled': false,
    },
    'shuffle_dungeons': {
        'limited': true,
        'global': true,
        'disabled': false,
    },
    'shuffle_basic': {
        'limited': true,
        'global': true,
        'disabled': false,
    },
    'shuffle_junk': {
        'limited': true,
        'global': true,
        'disabled': false,
    },
    'shuffle_connectors': {
        'limited': true,
        'global': true,
        'disabled': false,
    },
    'shuffle_water': {
        'limited': true,
        'global': true,
        'disabled': false,
    },
    'shuffle_annoying': {
        'limited': true,
        'global': true,
        'disabled': false,
    },
    'owlsanity': {
        'none': '',
    }
};

export const ladxrFlagLookup = {
    'boss': 'boss',
    'miniboss': 'miniboss',
};
export const ladxrValueLookup = {};

export const apDefaults = {
  "logic": "",
  "heartpiece": true,
  "seashells": true,
  "heartcontainers": true,
  "instruments": false,
  "tradequest": false,
  "witch": true,
  "rooster": true,
  "dungeon_keys": "",
  "nightmare_keys": "",
  "dungeon_beaks": "",
  "dungeon_maps": "custom",
  "randomstartlocation": false,
  "dungeonshuffle": false,
  "entranceshuffle": "none",
  "shufflejunk": false,
  "shuffleannoying": false,
  "shufflewater": false,
  "boss": "default",
  "miniboss": "default",
  "enemies": "default",
  "goal": "vanilla",
  "goalcount": "8",
  "itempool": "",
  "hpmode": "default",
  "hardmode": "none",
  "steal": "default",
  "evilshop": "",
  "bowwow": "normal",
  "overworld": "normal",
  "owlstatues": "",
  "keyholesanity": false,
  "shopsanity": "",
  "superweapons": false,
  "ap_logic": true,
  "shuffle_small": false,
  "shuffle_nightmare": false,
  "shuffle_maps": false,
  "shuffle_beaks": false,
  "shuffle_compasses": false,
  "prerelease": false,
  "nagmessages": false,
}

export function compareVersions(a, b) {
    const aParts = a.split('.').map(Number);
    const bParts = b.split('.').map(Number);
    const len = Math.max(aParts.length, bParts.length);

    for (let i = 0; i < len; i++) {
        const aPart = aParts[i] || 0;
        const bPart = bParts[i] || 0;

        if (aPart > bPart) {
            return 1;
        }

        if (aPart < bPart) {
            return -1;
        }
    }

    return 0;
}

export function parseDict(dict, flagLookup, valueLookup) {
    const result = {};

    for (const flag in dict) {
        if (!(flag in flagLookup)) {
            continue;
        }

        let value = dict[flag];

        if (flag in valueLookup && value in valueLookup[flag]) {
            value = valueLookup[flag][value]
        }

        if (value === 'true') {
            value = true;
        }
        else if (value === 'false') {
            value = false;
        }

        if (value === null) {
            continue;
        }

        result[flagLookup[flag]] = value;
    }

    return result;
}

export function slotDataToArgs(slotData, baseArgs = null) {
    baseArgs = baseArgs || apDefaults;
    const result = { ...baseArgs };

    Object.assign(result, parseDict(slotData, apFlagLookup, apValueLookup));

    result['dungeon_maps'] = 'custom';
    result['prerelease'] = Boolean(slotData.world_version && compareVersions(slotData.world_version, '13.2.8') >= 0);

    if (typeof result['goal'] === 'number') {
        result['goal'] = String(result['goal']);
    }

    // We have the new style ER flags that we need to translate
    if (result['entrancerules'] && (result['shufflejunk'] || result['shuffleannoying'] || result['shuffleconnectors'] || result['shufflewater'] || result['shufflebasic'])) {
        if (result['shuffleconnectors']) {
            if (result['entrancerules'] == 'normal') {
                result['entranceshuffle'] = 'mixed';
            }
            else {
                result['entranceshuffle'] = result['entrancerules'];
            }
        }
        else {
            result['entranceshuffle'] = 'simple';
        }
    }

    if (slotData['ladxr_settings']) {
        Object.assign(result, parseDict(slotData['ladxr_settings'], ladxrFlagLookup, ladxrValueLookup));
    }

    let filteredSlotData = { ...slotData };
    delete filteredSlotData['entrance_mapping'];
    delete filteredSlotData['hint_data'];
    console.log("Parsed slot data to args: ", filteredSlotData, result);

    return result;
}