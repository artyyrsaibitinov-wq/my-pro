Option Explicit
Dim shell, fso, projectPath, command, request, attempt, ready
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
projectPath = fso.GetParentFolderName(WScript.ScriptFullName)
command = "cmd.exe /c cd /d """ & projectPath & """ && npm.cmd run dev -- --host 127.0.0.1 --port 5173"
shell.Run command, 0, False
ready = False
For attempt = 1 To 40
  On Error Resume Next
  Set request = CreateObject("WinHttp.WinHttpRequest.5.1")
  request.SetTimeouts 500, 500, 500, 500
  request.Open "GET", "http://127.0.0.1:5173/", False
  request.Send
  If Err.Number = 0 Then
    If request.Status = 200 Then ready = True
  End If
  Err.Clear
  On Error GoTo 0
  If ready Then Exit For
  WScript.Sleep 500
Next
If ready Then
  shell.Run "http://127.0.0.1:5173/", 1, False
Else
  MsgBox "Site start timed out. Check that Node.js is installed and that npm install has completed in this project folder.", 48, "Rolls-Royce site"
End If
