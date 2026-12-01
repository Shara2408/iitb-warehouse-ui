# Design decisions

## Interpretation
A1 is a transient transfer point; the other 24 cells are one-pallet storage locations. Operations complete immediately; no physical shuttle or animation is simulated.

## Architecture and data
React/TypeScript calls a Django REST Framework API using JWT bearer tokens. Django stores users, locations, pallets, shuttle state, occupancy snapshots and activity logs in a relational database. SQLite is used locally through `SQLITE_PATH`; hosted deployment can use PostgreSQL through `DATABASE_URL`.

## Permissions
Admin can manage users and perform stock operations. Technician can perform load/unload. Auditor is read-only. Backend views enforce these roles; UI hides operations from read-only roles.

## Workflows and safeguards
Load validates required fields, positive quantity, storage location, occupancy and unique pallet number/barcode. Load and unload use database transactions. Unload retains the pallet row with `unloaded` status and clears its location. A1 is excluded from storage capacity. The UI polls the map/dashboard every three seconds.

## Historical chart
The seven rows are reproducible seeded sample snapshots. They are illustrative historical occupancy counts, not reconstructed live event telemetry. Each day's free capacity is 24 minus occupied capacity.

## Trade-offs and limitations
This exercise uses immediate operations, polling rather than WebSockets, and synthetic records. It does not integrate physical hardware, animate shuttle travel, or simulate battery state. Deployment/provider availability must be verified separately. Change the development secret and configure secure production settings before hosting.
