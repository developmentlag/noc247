const overnightWorkflow = {
  title: 'One failed backup, from alert to handover',
  steps: [
    {
      title: 'Triage',
      text: 'The ticket shows the device, the customer and the check that failed.',
    },
    {
      title: 'Approved action',
      text: 'Where the runbook allows a retry or a named check, we run it and write the result.',
    },
    {
      title: 'Escalation',
      text: 'Work outside the runbook goes to the named contact, then the fallback.',
    },
    {
      title: 'Recovery check',
      text: 'We check the monitor again and note whether the alert is still firing.',
    },
    {
      title: 'Handover',
      text: 'The receiving engineer sees the device, the checks, the owner and the next action.',
    },
  ],
};

module.exports = { overnightWorkflow };
