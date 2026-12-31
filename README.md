# Sprint Brief

[**Launch the interactive demo**](https://elvappdev.github.io/sprint-brief/)

An offline sprint dashboard for product owners, delivery leads and QA teams. Update a task once to refresh the burndown chart and prepare a stand-up summary.

## Try it in a minute

1. Open **index.html** in a modern browser. No installation, network access or account is required.
2. Open **Team update** to see who is blocked and why. The demo uses fictional tasks.
3. Move **Verify payment retries** from **Blocked** to **Done**. Progress goes from 59% to 73%. Open the brief again to see the change.
4. Select **New sprint** to start your own backlog. Use **Add task** to assign an owner and estimate effort. Click a task title to edit it. Advance the sprint day manually.

## How to read the chart

Progress is the share of total story points completed. Day zero is the current scope. The solid line subtracts completed work on its recorded completion day. The dashed line spreads work evenly across the sprint. Changes in estimates, deletions and reopened tasks recalculate past values. The chart does not retain a full change history.

## Data and backups

One sprint is saved in browser storage when available. Use **Export JSON** before starting a new sprint, clearing browser data or moving the file. **Import** restores a snapshot. There is no cloud sync or connection to company systems. Use fictional data for portfolio demos.

## Automated checks

With Node.js 20 or newer, run `node --test sprint.test.cjs` from this directory. The tests load the application's calculation and reporting functions directly from index.html. No packages are required.
