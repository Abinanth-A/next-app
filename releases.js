// Single source of truth for Next app releases
const RELEASES_DATA = [
                {
        version: "v1.2.0",
        date: "29 November 2026",
        isLatest: true,
        groups: [
            {
                type: "New",
                items: [
                    "Skipped tasks now come back: skip a task and it goes to the back of the line, then returns until you complete it. \"All done\" only shows when nothing is left.",
                     "Automatic update check: Next now tells you when a new version is ready, with a small popup. It only checks when you open the app, shows nothing if you're up to date or offline, and can be turned off in Settings. It's the only thing in Next that uses the internet."
                ]
            },
            {
                type: "Improved",
                items: [
                    "Simpler Next: energy matching has been removed. The next task is now chosen by due date, with Important tasks first.",
                    "Reminders no longer fire after you complete a task, whether you complete it from the widget, from the notification or in the app.",
                    "Recurring tasks now set up their next reminders right away, and a recurring task completed from the widget gets its next occurrence.",
                    "Long task titles on the widget are tidier: up to two lines, a clean ending, and the star sits right before the title.",
                    "The widget responds and refreshes faster after Complete and Skip."
                ]
            }
        ]
    },
            {
        version: "v1.1.10",
        date: "12 November 2026",
        isLatest: false,
        groups: [
            {
                type: "Improved",
                items: [
                    "Fixed the widget staying on a loading screen on some phones, including newer Android versions and fresh installs.",
                    "If the widget ever can't load, it now shows \"Open Next to refresh\" instead of loading forever.",
                    "The widget now shows a proper preview when you pick it from the widget list."
                ]
            }
        ]
    },
        {
        version: "v1.1.9",
        date: "11 November 2026",
        isLatest: false,
        groups: [
            {
                type: "New",
                items: [
                    "Important tasks: star the tasks that matter most. They show first, appear with a star on the widget, and can be filtered.",
                    "Reorder tasks: press, hold and drag a task on the Tasks screen to arrange your list your way."
                ]
            },
            {
                type: "Improved",
                items: [
                    "The Low, Medium, High and Important filters now show only unfinished tasks. Completed tasks stay under All.",
                    "A more reliable widget: Complete and Skip respond on every tap, it updates faster, stays in sync with the app, and no longer gets stuck loading."
                ]
            }
        ]
    },
    {
        version: "v1.1.8",
        date: "19 October 2026",
        isLatest: false,
        groups: [
            {
                type: "New",
                items: [
                    'Complete task button on reminder notifications: mark a task done straight from the notification, and its reminders stop.',
                    'Swipe to browse: on the Today screen, swipe the task card to browse everything due today.',
                    "Update reminder: a quiet monthly nudge to check What's new, which you can turn off in Settings."
                ]
            },
            {
                type : "Improved",
                items: [
                    "The Today screen now shows only tasks due today, with a note when overdue tasks are waiting in Tasks.",
                    "The home screen widget no longer shows tomorrow's tasks."
                ]
            }
        ]
    },
    {
        version: "v1.1.7",
        date: "18 October 2026",
        isLatest: false,
        groups: [
            {
                type: "New",
                items: [
                    'A new row on the About screen that opens this page, so you can see what changed in each version and download the latest one.'
                ]
            }
        ]
    },
    {
        version: "v1.1.6",
        date: "17 October 2026",
        isLatest: false,
        groups: [
            {
                type: "Fixed",
                items: [
                    'Tapping "Got it" on a reminder now stops all remaining reminders for that task. Previously some reminders could keep firing afterward.'
                ]
            }
        ]
    },
    {
        version: "v1.1.5",
        date: "14 October 2026",
        isLatest: false,
        groups: [
            {
                type: "New",
                items: [
                    "About Next: a new section in Settings that explains what Next is about.",
                    'A "Developed by Abinanth" credit on the About screen, the launch screen, and at the end of the task list.',
                    "Smaller download size."
                ]
            }
        ]
    },
    {
        version: "1.1.3 and earlier",
        date: "October 2026",
        isLatest: false,
        summary: "First public release."
    }
];

if (typeof window !== 'undefined') {
    window.RELEASES_DATA = RELEASES_DATA;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = RELEASES_DATA;
}
