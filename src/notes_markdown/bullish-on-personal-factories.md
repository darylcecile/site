---
title: "Why I'm bullish on Personal Factories"
date: "2026-12-11"
snippet: Why personal software factories can make AI-assisted work faster and more flexible, when they give people control over their workflows and verify the results.
tags: ["AI", "Productivity", "Software Factory", "Engineering"]
---

<InfoBox type="info">
<strong>Note:</strong> These are personal reflections on how Software Factories have been working for me. Your mileage will (and probably should) vary.
</InfoBox>


About 6 weeks ago, I started working on an internal Code Factory at GitHub. The primary objective was to identify ways to improve our developer workflow internally; simplifying process and making it easier for teams in DX to process and tackle maintenance tasks and other smaller issues in their backlogs. As the use of AI increased, we (along with the rest of the industry) were starting to notice an uptick in backlog growth, along with the burden of being human bottlenecks; so we decided to address it using automation.

Prior to this work, I had been building personal tools to help me with my day-to-day work (see [Groundwork](https://github.com/darylcecile/groundwork) and [Tuna](https://github.com/darylcecile/tuna)), so this felt like a natural next step. 

### What is a Software Factory?

I am often asked to explain what a 'software factory' is, and a lot of the times it ends up leading to more confusion. Perhaps I've not done a very good job at explaining it before, so I will attempt to explain it here using analogies. Before doing so, I think it's worth me putting on record that I - along with a few other engineers - believe that 'Factory' is probably not the right term to describe what it actually is. But the industry has yet again decided to go back to its roots and lean on [borrowed paradigms](https://blog.crisp.se/2010/03/16/henrikkniberg/1268757660000).

A software factory is a system (or set of systems) that work together to turn ideas into functional artefacts, through automated workflows and reduced need for guided iteration. It allows individuals (and teams) to produce output in a repeatable and consistent way that is easy to scale. A factory can coordinate tools, orchestrate agents, and manage workflows, with minimal human intervention.

A common misunderstanding of a factory is that it is a single-purpose pipeline built to repeat just one narrow job (like running migrations). This is not the case. Another way to think about it is that factories are distilled versions of engineering workflows, created to allow a group of agents to tackle different kinds of bounded, well-understood tasks (bugs, reviews, maintenance, features) the way a user would, without needing bespoke instructions and guidance every time.

Imagine you were running a film studio. You equip each department with the tools it needs, the rules it has to follow, and inform them of any resources they have available at their disposal. You ensure they are trained to work the way your studio needs, so that the studio can produce quality films. Every time a new brief comes in, instead of having to recruit new members and organise a new department, your studio is able to pull in the relevant specialist and equipment needed for that project. And those specialists know exactly how to do their job, and the processes that are in place in the studio. So even as the studio starts to get more briefs, it can organise itself based on the rules, processes, and resources it has available to get the film produced.

This is similar to a software factory. The user can configure which agents are available, what the agents know, what they have access to, instructions they need to follow, and a workflow for getting a deliverable from ideation to production.

### What makes it useful?

In order for a factory to be useful, it needs to reduce the burden on the human. If humans remain a blocker, the gains of having a factory become meaningless, because all of the time saving gets lost waiting on the human to perform and complete its review. This loss is magnified as the number of tasks on the waiting list grows. A factory that keeps getting tasks stuck waiting on human approval is not fit for purpose. It needs to have a way to unblock itself, take appropriate and proportionate action, investigate its own issues, and ideally even self-heal where safe to do so.

Another important requirement to having a good factory is the verification process. As factories encourage less human-intervention, there needs to be guardrails to ensure the produced output is accurate and is correctly put together. There are a couple of ways this can be done: One way is to have a verification framework in place for the agents to keep track of what they are doing, but also to validate they did the right thing. Verification frameworks can also help ensure that the agents performed necessary checks to certify that the output didn't cause any unwanted side-effects that were not addressed. Another way to do this is to isolate the agents working on a given task from each-other, and controlling what context they are able to pass on to one-another. For example, your validation agent should be isolated from your implementation agent; even better if they are each using different models from different providers. This helps keep verification legitimate, reducing the risk that the validation agent simply adopts the implementation agent's assumptions and rubber-stamping its work without independent proof.

There are many more ways to make a software factory useful and reliable, but as a starting point these should get you going.

### Centralised Factories

Once I had the first rough version of Factory deployed internally at GitHub and Hubbers from different teams started trying it out, the feedback started pouring in. Initially, it was a lot of excitement as Hubbers were able add small items that had been sitting in their backlogs for a while into the factory and see PRs being opened one by one. But as bigger items were being put through the factory, we started noticing tasks getting stuck more frequently (either due to environment limitations, or <Abbr title="Federal Risk and Authorization Management Program" link="https://www.fedramp.gov">FedRAMP</Abbr>-related review gates). As these piled up, frustration grew. 

As an escape hatch built into this experimental centralised factory, I added a 'Factory Supervisor' agent which didn't have access to anything except for other agent environments, traces, and logs - along with some administrative tools to perform cleanup, environment replacements, and recovery. This agent would also run on a regular cadence to answer any input-requests left by the working agents when appropriate, which helped tasks automatically get unstuck. The supervisor agent alleviated some pain when tasks got stuck, but it was useless when the user wanted to steer or re-allocate the task to another agent, and the user didn't have a lot of visibility inside the decisions that were being taken by the factory for allocation, recovery, etc. After a while of using it day to day, the tiny thorns I was experiencing became harder to ignore. The centralised nature of the factory and the inability to 'peek' inside, coupled with the Factory Supervisor's scope, made me a little uncomfortable, and it was hard for users to unblock themselves when their sandbox died or their agents got stuck, which made factory increasingly unpleasant to use.

So I started recommending users clone the repo and run it locally. When running locally, the Factory would still use existing primitives, but instead of sharing one database and doing multi-user secrets management, the local Factory would use SQLite and the Hubber's local `gh` session. This meant that when their factory task got stuck, they could also just ask GitHub Copilot to fix it directly. At this point, I was noticing a lot less bug-filing, and a lot more factory-generated PRs getting merged in. After a couple of conversations with the pilot users, I noticed that many of them had also added their own configs to the factory to further customise it for how they work and to boost confidence that their agents did the right thing.

### Making it personal

Seeing Hubbers benefit from running factory locally converted me on the idea that personal factories beat centralised ones for developer-driven work. Centralised cloud factories still make sense for always-on, event-driven loops (like reacting to production alerts or broken CI while no one is online) and I originally favoured them because I assumed we needed a central runtime to enforce enterprise controls (e.g. Copilot Code Review, best practices, verification, and CI checks).

In practice, the platform already enforces the non-negotiables downstream through branch rulesets, required checks, and review gates. What the local factory needed was *layering*: org-wide defaults sit at the base so PRs meet those requirements out of the box, team conventions layer on top, and individuals add their own configuration and signals without forking the whole thing.

Now, we are exploring ways to share these layered configurations across a team while letting individuals customise the local loop for how they actually work; giving them the speed, flexibility, and trust signals they need without taking on multiplayer infrastructure.

### Getting started

A good way to get started is to read how others are thinking about software factories:

- [What is a software factory?](https://yoichiozaki.github.io/en/blog/software-factory)
- [Adopting the software factory model: crawl, walk, run](https://www.warp.dev/blog/adopting-the-software-factory-model-crawl-walk-run)
- [Inside OpenAI's agentic software factory](https://newsletter.pragmaticengineer.com/p/openai-software-factory)

Once you are ready to get started, get your coding agent to review every session for interactions you've had. Get it to extract core workflows for main types of work you have done historically. For example; a workflow for PR review, another for fixing vulnerabilities, and one for building features. These workflows should be documented to cover patterns (research, implementation, testing, review) and contain extracted qualities and signals that you often look for (e.g. addressing Copilot Code Review comments, checking CI is green, etc - basically anything that you normally ask your agent to do manually during a process of developing a feature).

From this point, you have a core set of documents outlining the different steps and approaches you take when working with your agent to get from issue to deployment/merge. This can be used as the baseline for your personal software factory.

<hr/>

To be clear, I'm not suggesting that factories are the solution to every problem, or even to most of them. They aren't, and not every task is worth putting through one. But for the work where a factory does fit, one that has been created correctly can be genuinely valuable - it takes the repeatable, well-understood jobs off your plate, produces output in a consistent way, and stops you from being the bottleneck on your own backlog. The "created correctly" part is doing a lot of the work in that sentence though. Without guardrails, real verification, and a way for the factory to unblock itself when something goes wrong, you've just built a more elaborate way of waiting on a human. Get those right and the factory earns its place in your workflow. Get them wrong and it's just another thing to babysit.

So that's where I've landed. I'm bullish on personal factories not because they're tidy, or because they run themselves (most of the time they don't) but because they put the whole loop in your hands. You can see what it's doing, fix it when it breaks, and shape it around the way you actually work; which is constantly changing. That's the part I think is worth getting excited about.

Go ahead and build a factory!

Until next time… ✌🏽

