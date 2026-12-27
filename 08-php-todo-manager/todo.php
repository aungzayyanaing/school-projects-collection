<?php
// ✅ To-Do Manager — PHP (CLI, saves to todos.json)
// Run:  php todo.php add "Finish homework"
//       php todo.php list
//       php todo.php done 1
$file = __DIR__ . '/todos.json';
$todos = [];
if (file_exists($file)) {
    $contents = @file_get_contents($file);
    if ($contents === false) {
        echo "Could not read todos.json; nothing was changed.\n";
        exit(1);
    }
    $todos = trim($contents) === '' ? [] : json_decode($contents, true);
    if (!is_array($todos)) {
        echo "❌ todos.json is not valid JSON — fix or remove it; nothing was changed.\n";
        exit(1);
    }
    foreach ($todos as $todo) {
        if (!is_array($todo) || !is_string($todo['task'] ?? null) || !is_bool($todo['done'] ?? null)) {
            echo "❌ todos.json is not a valid to-do list — fix or remove it; nothing was changed.\n";
            exit(1);
        }
    }
    $todos = array_values($todos);    
}
$command = $argv[1] ?? 'list';

function save(string $file, array $todos): void {
    $json = json_encode($todos, JSON_PRETTY_PRINT);
    if ($json === false || @file_put_contents($file, $json) === false) {
        echo "❌ Could not save tasks to todos.json.\n";
        exit(1);
    }
}

switch ($command) {
    case 'add':
        $task = trim(implode(' ', array_slice($argv, 2)));
        if ($task === '') { echo "⚠️  Usage: php todo.php add \"task\"\n"; exit(1); }
        $todos[] = ['task' => $task, 'done' => false];
        save($file, $todos);
        echo "✅ Added: $task\n";
        break;
case 'done':
        if (isset($argv[3])) { echo "⚠️  Usage: php todo.php done 1\n"; exit(1); }
        $index = preg_match('/^\d+$/', $argv[2] ?? '') === 1 ? (int)$argv[2] - 1 : -1;
        if (!isset($todos[$index])) { echo "❌ No such task.\n"; exit(1); }
        $todos[$index]['done'] = true;
        save($file, $todos);
        echo "🎉 Done: {$todos[$index]['task']}\n";
        break;
    case 'list':
        if (isset($argv[2])) { echo "⚠️  Usage: php todo.php list\n"; exit(1); }
        echo "✅ To-Do List\n";
        if (!$todos) echo "  (empty — add one!)\n";
        foreach ($todos as $i => $todo) {
            $box = $todo['done'] ? '☑️' : '⬜';
            printf("  %d. %s %s\n", $i + 1, $box, $todo['task']);
        }
        break;
    default:
        echo "❌ Unknown command: $command\n";
        echo "Usage: php todo.php [add \"task\" | list | done 1]\n";
        exit(1);
}
