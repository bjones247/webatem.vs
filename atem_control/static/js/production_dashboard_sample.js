/* Visual-only sample for the loopback dashboard preview. No ATEM transport. */
(() => {
    const deviceId = 'ffffffffffffffffffffffffffffffff';
    const sources = Array.from({ length: 6 }, (_, index) => ({
        source: index + 1,
        short: `IN ${index + 1}`,
        long: ['Lectern Camera', 'Wide Stage Camera', 'Audience Camera',
            'Presentation Laptop', 'Playback Computer', 'Remote Guest'][index],
        port_type: 0, available_aux: true, available_me1: true,
    }));
    sources.push(
        { source: 0, short: 'BLK', long: 'Black', port_type: 1, available_aux: true, available_me1: true },
        { source: 1000, short: 'Bars', long: 'Color Bars', port_type: 2, available_aux: true, available_me1: true },
        { source: 90010, short: 'PGM', long: 'M/E 1 Program', port_type: 128, available_aux: false, available_me1: false },
    );
    const routes = [90010, 3, 3, 2, 5, 1000];
    const outputs = routes.map((liveSourceId, auxIndex) => ({
        outputId: auxIndex + 1, auxIndex, displayName: `OUT ${auxIndex + 1}`,
        liveSourceId, lastObservedSourceId: liveSourceId, routeStatus: 'observed',
        owner: auxIndex === 0 ? 'primary' : auxIndex < 3 ? 'virtual1' : 'other',
        observedRouteOwner: auxIndex === 0 ? 'primary' : 'other',
        savedOwners: auxIndex > 0 && auxIndex < 3 ? ['virtual1'] : [],
        available: true, conflicts: [],
    }));
    const config = {
        deviceId, revision: 1, config: {
            schemaVersion: 1,
            virtualSwitchers: {
                virtual1: { outputs: [1, 2], previewSource: 4, programTarget: 3 },
                virtual2: { outputs: [], previewSource: null, programTarget: null },
            },
            customNames: { primary: null, virtual1: null, virtual2: null },
            minimumPrimaryDestinations: true, preferences: {},
        },
    };
    const state = {
        is_connected: true, atem_name: 'SAMPLE ATEM — VISUAL PREVIEW', sources,
        auxOutputs: Object.fromEntries(routes.map((source, index) => [`aux${index + 1}`, source])),
        topology: { dsks: 0 }, dsks: [],
        mes: [{
            program: 1, preview: 2,
            transition: { style: 0, position: 0, in_transition: false,
                selection: { background: true, key1: false, key2: false, key3: false, key4: false } },
            usk: { states: [false], data: [{ fill_source: 1, key_source: 2 }] },
        }],
        dashboardSafety: {
            fresh: true, meCut: { reason: '', program: 1, preview: 2 },
            meSetup: { selection: { background: true, key1: false, key2: false, key3: false, key4: false },
                cutReason: '', autoReason: '' },
            aux: {}, usk: { '0': { reason: '', onAir: false } }, dsk: {},
        },
        dashboardRouting: {
            deviceId, revision: 1, stateFresh: true,
            capabilities: { outputMappingStatus: 'ready', outputMappingReason: '',
                programOutputSourceId: 90010, colorBarsSourceId: 1000 },
            outputs, conflicts: [], supersededVirtualOutputIds: [], programBackgroundSourceId: 1,
            groups: {
                virtual1: { outputIds: [2, 3], outputs: outputs.slice(1, 3),
                    previewSourceId: 4, previewSourceValid: true, savedProgramTargetId: 3,
                    routeStatus: 'uniform', liveSourceId: 3, programStatus: 'matched' },
                virtual2: { outputIds: [], outputs: [], previewSourceId: null,
                    previewSourceValid: true, savedProgramTargetId: null, routeStatus: 'empty',
                    liveSourceId: null, programStatus: 'no_outputs' },
            },
        },
    };
    window.dashboardVisualSample = { config, state };
})();
