import csv
import json

INPUT_FILE = "recommended_episodes.csv"
OUTPUT_FILE = "data.js"


def format_episode(row):
    """Parses a CSV row, cleans whitespace/asterisks, and formats it."""
    reason = " | ".join(row[4:]).strip()
    title = row[2].strip().rstrip("*").strip()

    status = row[3].strip().capitalize()
    if status == "Required":
        status = "Required"
    elif status == "Recommended":
        status = "Recommended"
    elif status == "Filler":
        status = "Filler"

    return {
        "id": f"S{int(row[0].strip()):02d}E{int(row[1].strip()):02d}",
        "season": int(row[0].strip()),
        "episode": int(row[1].strip()),
        "title": title,
        "status": status,
        "reason": reason,
    }


def main():
    episodes = []

    with open(INPUT_FILE, "r", encoding="utf-8") as f:
        reader = csv.reader(f, delimiter=",")
        next(reader)  # Skip header

        for row in reader:
            if len(row) >= 5 and row[0].strip().isdigit():
                episodes.append(format_episode(row))

    json_array = json.dumps(episodes, indent=2, ensure_ascii=False)
    js_output = f"const EPISODES = {json_array};\n"

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write(js_output)

    print(f"Successfully generated {OUTPUT_FILE} with {len(episodes)} episodes.")


if __name__ == "__main__":
    main()
