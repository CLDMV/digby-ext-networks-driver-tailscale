/**
 *
 *	@Project: @cldmv/digby-ext-networks-driver-tailscale
 *	@Filename: src/api/networks/driver/tailscale/tailscale.mjs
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
 * The node half's root leaf, at networks.driver.tailscale. It registers the driver with the networks extension once that
 * extension's driver contract exists (CLDMV/digby#19).
 */

export const name = "digby-ext-networks-driver-tailscale";

export function activate() {
	// Nothing to register yet.
}

export function deactivate() {
	// Nothing to take back yet.
}
