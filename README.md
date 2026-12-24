# Dhiraj Choudhari | Web application security

[Portfolio](https://dhirajgit-20.github.io/Portfolio/) · [VAPT demo](https://dhirajgit-20.github.io/Portfolio/assessment.html) · [SOC demo](https://dhirajgit-20.github.io/Portfolio/soc.html) · [Sample assessment PDF](assessment-sample.pdf)

## SentinelMind AI

A local Windows project for reviewing assessment evidence and monitoring the fictional CyberCorp employee portal. Built with Codex assistance.

![Assessment overview](dashboard.png)

### Explore the demo

Open Findings & retests in the VAPT demo. Compare the payroll export case with its retest record. Switch to SOC to inspect the event timeline. Both public views use fictional data and scripted responses. No personal assessment data, live AI service or scanner is hosted here.

### Run locally

1. Download [SentinelMind-AI.zip](SentinelMind-AI.zip) and extract it on Windows with Python 3.11 or later installed.
2. From the extracted project folder run `python -m venv .venv` and then `.venv\Scripts\python.exe -m pip install -r requirements.txt`.
3. Run `START.bat` to open the dashboard, employee portal and CyberRange. Use `STOP.bat` to shut down.
4. Optional local explanations use Ollama with Qwen2.5 3B. Review model output against the audit trail.

### Design

The Python server stores local records in SQLite. The assessment module imports sanitised reports, removes exact duplicates, calculates CVSS v3.1 from supplied metrics and tracks analyst decisions. ReportLab renders PDFs. CyberRange compares fixed training scenarios. The project does not scan external systems.

Keep private records out of version control. The local training portal is intended for a trusted single-user computer.
