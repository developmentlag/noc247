# Quora answers

Eight answers ready to paste. Each one should carry a line that the writer works at NOC247, so the affiliation is on the page. They are written in the first person plural for Shenal or Mihir to personalise. No client names, no percentages, no invented outcomes.

## 1. How do MSPs cover after-hours alerts without burning the on-call engineer?

I work at NOC247. The useful split is between alerts that repeat and incidents that need a person. Export one week from the hours your desk is off. Count both. Tune the repeats. For the incidents that remain, either put another employed seat on the rota or hand that window to someone else under a written runbook. A runbook that allows a backup retry is specific. A runbook that says "use your judgement" pushes the night back onto your senior engineer. The handover the next morning should name the device, the checks, the owner and the next action. If those four things are missing, the night was not covered. It was deferred.

## 2. What is the difference between a NOC and a SOC for an MSP?

I work at NOC247. A NOC watches the operational monitors you already run, triages them, and does only the actions you have approved. A failed backup, a down service, a link that dropped. A SOC is concerned with security telemetry, investigation, and sometimes containment. Containment needs its own approval, because isolating a host is not the same decision as retrying a backup. Buying one and describing it as the other leaves a gap you will find during an incident. Ask the provider which console they sit in, which actions they may take, and who has to approve anything else.

## 3. What does a useful shift handover look like?

I work at NOC247. The next engineer is tired and late. They need one list, not the whole night rewritten. For each open item: asset or customer, ticket number, impact, priority, current owner, actions already taken, evidence, current state, the next action, a deadline with a time zone, who was called, and a line for the receiver to accept it. Until that acceptance is written, the sender still owns the item. Ending the shift is not a reason to close the ticket.

## 4. Should an MSP build a 24/7 NOC or outsource the night queue?

I work at NOC247. Compare the same hours and the same devices. A full week is 168 hours. A 40-hour seat covers 40 of them. If every paid hour were on the queue you would need 4.2 seats. If 20 percent of paid time is leave, sickness or training, the figure is 5.25. Three shifts on a diagram are not three people. Add the cost of the tools and the hours your own managers will still spend. Then decide. A percentage saving on a vendor slide is not that comparison. Use your own loaded hourly cost.

## 5. Can a NOC work inside the RMM we already pay for?

I work at NOC247. Yes, if you create an account and you can revoke it. The RMM is where the alert is detected. The PSA is where the morning engineer looks for ownership. They are different products even when the logo on the invoice is the same family. NinjaOne is not automatically your ticketing system. ConnectWise Automate is not ConnectWise PSA. Datto RMM is not Datto backup. The provider should say which account they need and which action they will refuse to take.

## 6. How should a UK MSP think about bank holiday NOC cover?

I work at NOC247. Write the dates. England, Scotland, Wales and Northern Ireland do not share one list. A sentence that says holidays are included is not a calendar. Also write the handover in UK local time, and say what happens on the mornings the clocks change. If you want 08:00 UK time all year, say that. If you want a fixed UTC instant, say that instead. The engineers at our company are based in Mumbai. That is a delivery fact. It is not a UK office, and it does not need to be one for the ticket to land in your PSA before your desk starts.

## 7. What should a holiday change freeze tell the NOC?

I work at NOC247. A freeze stops changes. It should not stop monitoring or stop a ticket being written. Name the start and end in a time zone. Name the devices. Name the person who may approve an emergency change, and a fallback. Write the rollback before the change starts, and write what "recovered" means so someone can check the monitor afterwards. Reopening is a person and a time. Until that note exists, the freeze rules still apply.

## 8. What is a sensible first scope if we have never used an external NOC?

I work at NOC247. Start with the devices that hurt if they wait until morning, often a short list of servers and network gear, and with the hours your own desk is actually off. You do not need every workstation on day one. Standard onboarding, in our case, is access, mapping those devices, and a check that the account can see them and write the ticket. There is no setup fee for that. If you want a pile of new runbooks written from nothing, that is a different piece of work and it should be quoted before anyone starts. Ask any provider the same question. If they cannot point at the stop rule in the runbook, you are buying an answering habit, not a NOC.
