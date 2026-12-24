lines = [f"file 'part_{i:02d}.wav'\n" for i in range(27)]
with open("parts.txt", "w") as f:
    f.writelines(lines)
