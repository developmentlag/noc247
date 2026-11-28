const overnightWorkflow = {
  title: 'One failed backup, from alert to handover',
  steps: [
    {
      title: 'Triage',
      text: 'The ticket shows the device, the customer and the check that failed. A repeat of an open alert is added to that ticket.',
    },
    {
      title: 'Approved action',
      text: 'Where the runbook allows a retry or a named check, we run it and write the result. Where it does not, we stop.',
    },
    {
      title: 'Escalation',
      text: 'Work outside the runbook goes to the named contact. If they do not answer, we use the fallback contact and record the attempt.',
    },
    {
      title: 'Recovery check',
      text: 'We check the monitor again. A clear result is noted. An alert that is still firing stays open with the current state.',
    },
    {
      title: 'Handover',
      text: 'The receiving engineer sees the device, the checks, the owner and the next action. The shift ending does not close the ticket.',
    },
  ],
};

module.exports = { overnightWorkflow };
