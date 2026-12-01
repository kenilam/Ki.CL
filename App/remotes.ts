import {
  registerGlobalPlugins,
  type ModuleFederationRuntimePlugin,
} from '@module-federation/runtime';

import { UNITS } from '@/units';

// A remote's own config names where it loads the remotes it uses, so every registration, the remotes' own included, is
// pointed at Ki.CL's addresses. The runtime keeps the remote it emitted, not the hook's answer, so the entry is set on
// that object.
const plugin: ModuleFederationRuntimePlugin = {
  name: 'kicl-units',
  beforeRegisterRemote: (args) => {
    const unit =
      UNITS[(args.remote.alias ?? args.remote.name) as keyof typeof UNITS];

    if (unit && 'entry' in args.remote) {
      args.remote.entry = `${unit.address}/client/mf-manifest.json`;
    }

    return args;
  },
};

// The host loads its runtime plugins before any remote's container, by their default export. A plugin applies to the
// host's own instance; registering it globally as well reaches every container built after it.
export default function units(): ModuleFederationRuntimePlugin {
  registerGlobalPlugins([plugin]);

  return plugin;
}
