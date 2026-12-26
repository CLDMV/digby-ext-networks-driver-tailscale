/**
 *
 *	@Project: @cldmv/digby-ext-networks-driver-tailscale
 *	@Filename: rummage.manifest.mjs
 *	@Date: 2026-12-23T23:47:18-08:00 (1798098438)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-12-23T23:47:18-08:00 (1798098438)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/*
 * THE manifest: rummage discovers this package by this file's presence and reads its default export.
 *
 * The package's own code sits in the networks extension's namespace, at networks.driver.tailscale.*. The leaves the
 * networks extension calls get an entry in `callers` as they are added.
 */

export default {
	protocol: { version: "1.0" },
	i18n: { prefix: "networks.driver.tailscale" },
	// The driver id this package registers: the networks extension accepts it from this package and from nobody else.
	provides: { "networks.driver": ["tailscale"] },
	// Mounted and activated before this package, so its register leaf is there.
	requires: ["@cldmv/digby-ext-networks"]
};
