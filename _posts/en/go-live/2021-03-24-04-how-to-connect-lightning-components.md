---
title: "Connect a dashboard to Lightning components"
nav: "Lightning events"
description: "With the Analytics SDK, a click on a dashboard can update a Lightning component, and a component can filter the dashboard on the same page."
lang: en
section: go-live
number: 4
slug: how-to-connect-lightning-components
icon: plug-zap
permalink: /en/go-live/how-to-connect-lightning-components/
video: "-_XMAbPTbW4"
start: 260
end: 340
moments:
  - at: 260
    label: "What the SDK is for"
  - at: 274
    label: "Skills you need"
  - at: 286
    label: "A click that others can hear"
  - at: 315
    label: "Where to read more"
questions:
  - q: "How can a Lightning component set a filter on an embedded dashboard?"
    a: "It fires the wave:update event with the filter as a JSON string, the developer name of the dashboard and the type \"dashboard\"."
  - q: "When is the SDK too much for an embedded dashboard?"
    a: "When you only need to filter by the record on the page. The dashboard component in Lightning App Builder has a filter setting for that and needs no code."
snippets:
  - title: "Filter an embedded dashboard from an Aura component"
    lang: js
    code: |
      ({
        showWonDeals: function (component) {
          var filter = {
            datasets: {
              opportunities: [
                { fields: ["StageName"], selection: ["Closed Won"] }
              ]
            }
          };
          var evt = $A.get("e.wave:update");
          evt.setParams({
            value: JSON.stringify(filter),
            devName: component.get("v.dashboardName"),
            type: "dashboard"
          });
          evt.fire();
        }
      })
links:
  - title: "Salesforce Developers: update event example"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example1.html
  - title: "Salesforce Developers: selectionChanged event example"
    url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-web-example2.html
---
You can place a dashboard on a Lightning page without code. The Analytics SDK is for the next step: when the dashboard and other components on the page should react to each other.

It works with events, in both directions:

- **From the dashboard.** A user selects a bar. The dashboard sends `wave:selectionChanged` with the selected rows, and your component can show the matching record.
- **To the dashboard.** A user picks a value in your component. It sends `wave:update`, and the dashboard filters itself.

You need some Salesforce development for this: components, events and JavaScript. It is a good skill to have next to dashboard building, because few people know both sides.

When a filter does nothing, check the names first. The event needs the developer name of the dashboard and of the dataset, not the labels you see on screen. A wrong name usually gives no visible error.

Try the filter setting of the standard dashboard component before you write code. It is enough for many record pages.
