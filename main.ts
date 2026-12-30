import F from"fs"
let s=F.readFileSync(process.argv[2],"utf8")
if(s){
let lines=s.split("\n")
if(lines[lines.length-1]==="")lines.pop()
process.stdout.write(lines.reverse().join("\n")+"\n")
}
