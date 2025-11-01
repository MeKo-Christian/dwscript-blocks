# DWScript in Visual Programming: Technical Documentation Blueprint

## 1. Context, Goals, and Audience

DWScript is a strongly typed, Object Pascal–family scripting engine designed for safe embedding in host applications and for generation of JavaScript targeting browser and canvas-based experiences. It emphasizes clarity and reliability: contracts (preconditions and postconditions), inline declarations, generalized case-of, operator overloading, and a sandboxed execution model are core to the language’s design. The engine exposes capabilities through Delphi runtime type information (RTTI), includes a high‑performance server sample architecture based on Windows HTTP.SYS, and provides connectors for JSON and popular database technologies.[^1][^2][^3]

This blueprint serves engineers who evaluate DWScript for visual programming in browser contexts and who may pair it with the go‑dws WebAssembly (WASM) port. It clarifies what runs natively in DWScript versus what depends on go‑dws, and it provides implementation guidance for frontend tooling and lightweight scripting. It also flags where public documentation is incomplete and proposes workarounds and risk‑managed adoption paths.

Key takeaways:
- DWScript’s core language and server‑side capabilities are proven in the Pascal ecosystem, while its browser/graphics story hinges on JavaScript code generation and, in the Go ecosystem, on the go‑dws WASM runtime.
- The go‑dws port enables WASM execution and a browser playground; however, it is explicitly work‑in‑progress and not production‑ready.
- Browser deployment requires attention to MIME types, caching, compression, CSP, and CORS; performance hinges on initialization, compile‑once/run‑many patterns, batching UI updates, and binary size optimization.

Information gaps to note:
- The official, centralized catalog of the standard library is incomplete; capabilities appear across modules and demos.
- The long‑term maintenance status of the original JavaScript code generator after 2011 is unclear.
- A full, current list of version‑specific feature deltas is not centrally maintained.
- Precise production readiness guidance for go‑dws and definitive licensing confirmation are not present in the collected materials.[^1][^2][^3][^4]

## 2. DWScript Fundamentals: Constructs, Syntax, and Type System

DWScript offers the constructs Pascal developers expect—variables, functions, procedures, loops, conditionals, classes, interfaces, and records—paired with modern conveniences such as inline declarations, type inference, contracts, and operator overloading. It generalizes case‑of beyond ordinals, supports compound assignment operators, and provides delegates for event‑like patterns. Safety is emphasized: variables are initialized, and access to destroyed objects throws exceptions.[^1][^7]

As of version 2.3, generics and closures were not supported, which shapes API design and encourages alternative patterns (records with methods, delegates, dynamic arrays) until language updates close these gaps.[^7]

To orient implementers, Table 1 distills core constructs, notable behaviors, and example patterns.

Table 1. Language constructs quick reference

| Construct | Summary | Notable Extensions/Limitations | Example Snippet |
|---|---|---|---|
| Variables | Scoped, inline declarations; initialized by default | Type inference via := | var i := 20; |
| Functions/Methods | Procedures and functions with contracts | require/ensure blocks; old in ensure | function AbsSum(a, b: Float): Float; require a >= 0; b >= 0; ensure Result = a + b; |
| Loops | for, while, repeat | Generalization of for..in as of v2.2 limited to arrays/enums | for x in arr do ... |
| Conditionals | if/then/else | Implies operator supported | if A implies B then ... |
| Classes/Interfaces/Records | OOP with interfaces; records can have methods | Meta-classes supported | type TMyClass = class; ... end; |
| Operator Overloading | Custom operators supported | Compound assignments disallowed on properties | operator +(a, b: TPoint): TPoint; |
| Delegates | Unified function/method pointers | Ambiguity resolved via @ | type TMyFunc = function (i: Integer): String; |

DWScript’s type system spans base types, optional scientific types, arrays (including dynamic arrays with pseudo‑methods), and complex constructs such as classes, records, interfaces, delegates, meta‑classes, enumerations, and sets. Table 2 summarizes the type landscape and key notes.[^7][^1]

Table 2. Type system matrix

| Category | Types | Notes and Capabilities |
|---|---|---|
| Base | Integer, Float, Boolean, String | Strong typing; initialized by default |
| Optional | Variant, TComplex, TVector, TMatrix | Scientific/mathematical extensions |
| Arrays | Static and dynamic arrays | Dynamic arrays: reference types with pseudo-methods (Add, Delete, IndexOf, Length, SetLength, in) |
| Complex | Classes, Records, Interfaces, Delegates, Meta‑classes, Enumerations, Sets | Records can have methods; meta‑classes supported; delegates unify function/method pointers |
| Limitations | Generics and closures (as of v2.3) | Not supported in v2.3 |

Two design choices carry implementation implications. First, dynamic arrays are reference types with convenience pseudo‑methods, which makes common collection patterns concise but requires developers to reason about aliasing and reference semantics. Second, contracts enable clear interfaces and invariants; use them to fence host integration boundaries where embedding exposes APIs to scripts.

### 2.1 Contracts and Safe Execution

Contracts—require/ensure blocks and the old identifier in postconditions—make preconditions and postconditions explicit. This is especially helpful where scripts call into host APIs: contracts document expectations, and violations throw exceptions, helping surface integration faults early. Combined with automatic memory management and exceptions on invalid destruction, contracts support a disciplined, safe execution model conducive to sandboxed environments.[^7]

## 3. Libraries, Connectors, and Tooling

DWScript’s ecosystem spans server‑side scripting with HTTP.SYS, database connectivity, JSON handling, and Delphi host integration via RTTI and COM. A JavaScript code generator provides a client‑side target for strongly typed routines and DOM interop, with a Canvas demo illustrating feasibility. An experimental JIT exists for Win32/Win64, and an LSP implementation brings modern IDE affordances.[^2][^1][^3][^4][^5][^8][^11][^12][^13][^14][^15]

Table 3 outlines key modules and connectors and where they fit.

Table 3. Library and connector overview

| Module/Connector | Purpose | Integration Surface |
|---|---|---|
| Web server sample | High-performance HTTP server using HTTP.SYS; pages/JSON via DWScript | Compiled script cache, hot reload, SSL, domain auth |
| DataBase module | Database connectivity (SynDB/UIB; SQLite demonstrated) | Server-side scripting access to databases |
| JSON module | Parsing and generating JSON from scripts | Lightweight syntax for data exchange |
| WebEnvironment | Access to HTTP requests/responses and server context | Script-level request/response handling |
| COM Connector | Optional COM/OLE capability | External COM automation |
| RTTI Connector | Direct RTTI connectivity | Automatic exposure of Delphi types to scripts |
| JavaScript CodeGen | Transpile DWScript to JS | Client-side execution and DOM interop |
| JIT Compiler (experimental) | Performance-oriented execution | Win32/Win64 |
| Assembler (optional) | 32-bit assembly capability via NASM | Specialized performance work |

In practice, the Web server sample demonstrates a robust baseline: a compiled script cache, parallel execution, hot reload on file changes, SSL via HTTP.SYS, and domain authentication (NTLM/Kerberos). This enables dynamic pages and JSON APIs without leaving the Pascal ecosystem.[^2]

### 3.1 Delphi Host Integration via RTTI

Delphi hosts can expose types and objects to scripts automatically via RTTI, allowing scripts to operate on host objects with compile‑time type checks. This encourages safe, feature‑rich integration without bespoke bindings for every API surface. Combined with the sandbox, RTTI offers a principled way to open capabilities to scripts while retaining control over entry points and memory safety.[^1]

## 4. Web-related Capabilities: Server-side and Client-side

The server‑side feature set is anchored by HTTP.SYS, compiled caching, hot reload, SSL, domain authentication, an HTML filter that intermixes Pascal with markup, and modules for JSON and database access. Security and performance guardrails—sandboxing, loop protection, and safeguards against memory issues—help maintain stability under load.[^2][^11]

Table 4 summarizes the server feature matrix and typical use cases.

Table 4. Server-side features matrix

| Feature | Detail | Use Case |
|---|---|---|
| HTTP.SYS base | High-performance kernel-level HTTP server | Scalable web services |
| Script cache | Compiled scripts cached; parallel execution | Throughput and low latency |
| Hot reload | TdwsFileNotifier invalidates and updates scripts on change | Rapid development |
| SSL | HTTPS via HTTP.SYS | Secure transport |
| Domain auth | NTLM/Kerberos for intranets | Single sign-on |
| HTML filter | Intermix Pascal with HTML; customizable delimiters | Templated content generation |
| JSON/DataBase modules | Dynamic JSON and database access | APIs and data-driven sites |

Client‑side, the JavaScript code generator supports strongly typed DWScript that interoperates with the DOM and JavaScript. A Canvas demo proves viability for 2D graphics and interactive frontends. The code generator prioritizes readable output; use it for front‑end logic and visual routines where Pascal‑like clarity and type safety improve maintainability.[^2][^4][^5]

### 4.1 Graphics via JavaScript Code Generation

With HTML5 Canvas, DWScript can drive graphics through generated JavaScript. The approach favors readable output and compile‑time checking for complex routines where vanilla JavaScript can be error‑prone. If richer graphics are required, host integration in Delphi can expose native frameworks (e.g., OpenGL) through RTTI, preserving safety while delivering performance.[^5][^1]

## 5. WebAssembly Integration via go-dws

The go‑dws project ports DWScript to Go with explicit goals: identical semantics across native Go and WASM targets, an idiomatic implementation, incremental parity with the original language, and a browser playground. Its architecture separates the language engine (lexer, parser, AST, semantic analysis, interpreter) from platform shims (native vs WASM). This enables a single codebase to run in a CLI, embed in Go apps, and execute in the browser via WASM.[^16][^18][^20]

go‑dws documents three WASM build modes—monolithic, modular, and hybrid—each trading size and loading behavior. These modes are accompanied by optimization guidance using binaryen and link-time stripping, and practical expectations for size and load times. The JavaScript API is intentionally simple: initialize an instance, compile once and run many times, or eval in one step; stream output and errors via callbacks; and dispose when done.[^17][^18][^19]

Table 5 compares build modes.

Table 5. Build modes comparison

| Build Mode | Uncompressed Size | Optimized Size | gzipped Size | Execution Characteristics |
|------------|-------------------|----------------|--------------|---------------------------|
| Monolithic | 4–5 MB            | 2.5–3 MB       | 1–1.5 MB     | Single artifact; simplest deployment; larger load |
| Modular    | 1–2 MB (initial)  | 800 KB–1.2 MB  | 400–600 KB   | Split payloads; faster incremental loads |
| Hybrid     | 2–3 MB            | 1.5–2 MB       | 700 KB–1 MB  | Balanced trade-off between simplicity and size |

Table 6 captures network performance expectations.

Table 6. Network performance expectations

| Scenario | Expected Load Time/Size | Notes |
|----------|--------------------------|-------|
| First load (uncached) | ~1–2 seconds on ~5 Mbps broadband | Includes WASM module download and initialization |
| Subsequent loads (cached) | < 500 ms | Leverages browser caching |
| gzip reduction | 50–70% size reduction | Compresses WASM artifact for faster download |

The JavaScript API surface supports common workflows with clear error handling. Table 7 summarizes the API.

Table 7. JavaScript API surface summary

| Method | Parameters | Return Type | Description |
|--------|------------|-------------|-------------|
| constructor | none | DWScript instance | Creates a new DWScript instance with its own compilation context and caches |
| init(options) | { onOutput, onError, onInput, fs? } | Promise<void> | Initializes instance; registers callbacks; fs currently logs a warning |
| compile(source) | string | { id: number, success: boolean } | Compiles source code without executing; returns a program object |
| run(program) | { id: number } | { success, output, executionTime } | Executes a previously compiled program |
| eval(source) | string | { success, output, executionTime } | Compiles and executes source in one step |
| on(event, callback) | 'output'|'error'|'input', function | void | Registers event listeners for output, errors, and prompts |
| setFileSystem(fs) | fs object | void | Placeholder; logs warning; full implementation pending |
| version() | none | { version, build, platform } | Returns version metadata |
| dispose() | none | void | Releases resources and memory |

Error taxonomy is explicit. Table 8 organizes common cases and handling patterns.

Table 8. Error types and handling patterns

| Error Type | Typical Cause | Handling Pattern |
|------------|---------------|------------------|
| InitializationError | Module load or instance creation failure | Surface non‑retryable error; verify asset paths and headers |
| ArgumentError | Invalid method arguments | Validate inputs; add guard checks |
| CompileError | Source code fails parsing or semantic checks | Display diagnostics with line/column and source snippets |
| RuntimeError | Errors during program execution | Capture stack traces; present user‑friendly messages |
| ProgramError | Invalid program reference used in run | Ensure program object validity; reuse compiled programs |

### 5.1 Initialization and Event Model

Initialization registers callbacks for output, error, and input. Output streams drive console panes; error events supply type and message for diagnostics; input requests prompt the host UI for user data. Version metadata aids build reporting and debugging. Dispose patterns are essential in single‑page applications where multiple instances may be created over time.[^18]

Table 9 maps callbacks to typical UI integrations.

Table 9. Event callbacks mapping

| Event | Callback Signature | Typical UI Integration |
|-------|--------------------|------------------------|
| output | (text: string) => void | Append to console DIV; stream output with throttling/batching |
| error | (error: Error) => void | Show toast/alert; log to analytics; highlight editor pane |
| input | (prompt: string) => string | Display modal prompt; return user input; fallback to empty string |

### 5.2 Performance Expectations and Optimization

In WASM, execution runs at approximately 50–80% of native Go performance, with initialization under ~100 ms and simple program compilation in ~1–5 ms. Binary sizes vary by mode; gzip reduces size by 50–70%. Operational guidance emphasizes compile‑once/run‑many, batching UI updates, and disposing instances promptly.[^17][^18][^19]

Table 10 consolidates performance expectations.

Table 10. Performance summary table

| Metric | Expected Range/Behavior | Notes |
|--------|-------------------------|-------|
| WASM vs native Go speed | ~50–80% | Interpreter overhead; future bytecode/JIT |
| Initialization time | < 100 ms | Module load and instance setup |
| Compilation time | ~1–5 ms for simple programs | Larger programs take longer |
| Monolithic size | 4–5 MB (optimized 2.5–3 MB) | gzipped ~1–1.5 MB |
| Modular size | 1–2 MB (optimized 800 KB–1.2 MB) | gzipped ~400–600 KB |
| Hybrid size | 2–3 MB (optimized 1.5–2 MB) | gzipped ~700 KB–1 MB |
| First load | ~1–2 seconds on ~5 Mbps | Includes WASM fetch and initialization |
| Cached load | < 500 ms | Browser cache benefits |
| gzip reduction | 50–70% | Significant for web delivery |

Optimization tactics:
- Use binaryen (wasm‑opt) and link-time flags (-ldflags=-s -w) to shrink binaries.[^17][^25]
- Prefer modular/hybrid builds for repeat users to reduce initial payload.[^17]
- Reuse compiled program objects and batch DOM updates to minimize overhead.[^18]
- Serve with gzip/brotli and long‑lived cache headers; version artifacts for cache busting.[^17][^23]

## 6. Browser Compatibility and Deployment Requirements

WebAssembly is supported across modern browsers, with a canonical specification and guidance available from the official site and the Go WebAssembly wiki. The go‑dws playground demonstrates feasibility and documents API behaviors in-browser. In deployment, correctness and performance hinge on proper headers and policies.[^23][^24][^19]

Table 11 lists a deployment checklist.

Table 11. Deployment checklist

| Item | Requirement/Guidance |
|------|-----------------------|
| HTTP server | Serve static files; ensure correct WASM MIME type |
| Caching headers | Cache WASM and assets for faster subsequent loads |
| Compression | Enable gzip/brotli for WASM and scripts |
| CORS | Ensure cross‑origin policies allow module fetches |
| Content Security Policy | Align CSP to permit WASM instantiation and script execution |
| Error reporting | Route runtime errors to logs/analytics |
| Versioning | Timestamp or hash build artifacts for cache busting |

Browser variability remains a practical consideration. Teams should test across major browsers and devices, instrument initialization and execution paths, and implement graceful fallbacks where WASM or module loading is constrained.[^23][^24]

### 6.1 Security Considerations

Content Security Policy (CSP) must permit WASM instantiation and script execution. When server‑side features are used, domain authentication (NTLM/Kerberos) can provide Single Sign‑On for intranets. Scripts run sandboxed, with loop protection and safeguards against memory issues; host integration boundaries should be fenced by contracts and controlled exposure via RTTI.[^2][^11]

## 7. Performance Characteristics and Optimization Tips

For DWScript in Pascal contexts, the experimental JIT for Win32/Win64 provides a path toward improved execution speed, while the server’s compiled cache and parallel execution deliver throughput. Contracts and safe destruction help avoid costly runtime faults. On WASM via go‑dws, performance is governed by initialization latency, compilation time, and binary size; practical optimization includes binaryen, link-time stripping, gzip/brotli, and asset caching.[^2][^3][^17][^25]

Table 12 summarizes optimization levers across DWScript Pascal, JS CodeGen, and WASM.

Table 12. Optimization levers and effects

| Platform | Lever | Expected Effect | Notes |
|----------|-------|-----------------|-------|
| DWScript (Pascal) | JIT (Win32/Win64) | Faster execution | Experimental; profile hot paths |
| DWScript (Pascal) | Script cache | Throughput and latency | Compile once; parallel execution |
| DWScript (Pascal) | Contracts | Safer integration | Fail fast on violations; document boundaries |
| JS CodeGen | Readable output | Maintainability | Aids debugging; optimize generated JS as needed |
| WASM (go‑dws) | binaryen (wasm‑opt) | Size reduction | Improves load time; enable Link-Time Optimization |
| WASM (go‑dws) | Link-time flags (-ldflags=-s -w) | Smaller binary | Strip debug info; reduce download size |
| WASM (go‑dws) | gzip/brotli | 50–70% reduction | Material for mobile and low bandwidth |
| WASM (go‑dws) | Compile‑once/run‑many | Lower per‑run overhead | Reuse compiled program objects |
| WASM (go‑dws) | Batch UI updates | Smoother rendering | Throttle output; reduce DOM churn |

Table 13 revisits performance metrics for WASM deployments.

Table 13. WASM performance metrics

| Metric | Expected Range/Behavior | Notes |
|--------|-------------------------|-------|
| Execution speed vs native Go | ~50–80% | Interpreter overhead |
| Initialization | < 100 ms | Module and instance setup |
| Compilation | ~1–5 ms for simple programs | Keep units small; reuse programs |
| First load | ~1–2 seconds on ~5 Mbps | Combine with caching and compression |
| Cached load | < 500 ms | Strong repeat‑visit benefits |
| Size (monolithic) | 4–5 MB → gzipped 1–1.5 MB | Simple deployment |
| Size (modular) | 1–2 MB → gzipped 400–600 KB | Faster initial load |
| Size (hybrid) | 2–3 MB → gzipped 700 KB–1 MB | Balanced |

## 8. Known Limitations and Workarounds

Several limitations require pragmatic workarounds or phased adoption:

- Original DWScript (Pascal): No generics or closures as of v2.3. Workaround: use records with methods, delegates, and dynamic arrays; design APIs to minimize reliance on higher‑order functions.[^7]
- go‑dws (WASM): Work‑in‑progress status; not production‑ready. Some APIs (e.g., custom filesystem) are incomplete. Use the CLI and playground for experimentation, and avoid business‑critical deployments until parity improves.[^17][^18]
- Licensing: DWScript is released under MPL 1.1; JavaScript CodeGen carries GPL v3 implications per repository notes. Confirm compliance early and consider isolating CodeGen to components where licensing is acceptable.[^3][^1]

Table 14 organizes limitations by component with impact and workarounds.

Table 14. Limitations matrix

| Component | Limitation | Impact | Workaround | Tracking Reference |
|-----------|------------|--------|------------|--------------------|
| DWScript (Pascal) | No generics/closures (v2.3) | API expressiveness constrained | Records with methods; delegates; dynamic arrays | [^7] |
| DWScript (Pascal) | Experimental JIT | Production readiness unclear | Use interpreter; profile; adopt JIT cautiously | [^3] |
| DWScript JS CodeGen | Long‑term maintenance unclear | Client‑side risk | Isolate usage; validate generated output; consider go‑dws | [^4][^5] |
| DWScript Standard Library | Central catalog incomplete | Integration uncertainty | Use modules and demos; document custom wrappers | [^2][^11][^12][^13][^14][^15] |
| go‑dws (WASM) | Work‑in‑progress; API gaps (fs) | Not production‑ready | Use for prototyping; track roadmap; avoid critical paths | [^17][^18] |
| Licensing | MPL 1.1; CodeGen GPL v3 | Compliance risk | Review licenses early; isolate GPL components | [^3][^1] |

## 9. Future Enhancement Possibilities and Roadmap Signals

The go‑dws roadmap outlines staged progress across core language, OOP, and advanced features, with performance tuning via bytecode and potential JIT in later stages. High‑priority deferred tasks include indexed/expression‑based properties, record methods, compound assignment operators, for‑in enumerator loops, character literals, and external function registration. There are long‑term ambitions for additional backends, including JavaScript generation and LLVM, and an FFI layer for registering host functions.[^21][^22]

Table 15 maps roadmap items to benefit and status.

Table 15. Roadmap mapping

| Feature | Target Component | Expected Benefit | Status | Notes |
|---------|------------------|------------------|--------|-------|
| Bytecode interpreter | go‑dws | Faster execution | Planned | Reduce interpreter overhead |
| JIT compilation | go‑dws | Near‑native speed | Planned | Profile and validate stability |
| External Function Registration (FFI) | go‑dws | Host integration | Planned (High) | Register Go functions callable from DWScript |
| Indexed/expression‑based properties | go‑dws | Advanced semantics | In Progress | High‑priority deferral |
| Record methods | go‑dws | Better design patterns | In Progress | High‑priority deferral |
| Compound assignment operators | go‑dws | Expressiveness | In Progress | High‑priority deferral |
| For‑in enumerator loops | go‑dws | Iteration ergonomics | In Progress | Arrays, sets, strings, ranges |
| Character literals | go‑dws | Syntax completeness | Planned | Small but useful |
| JavaScript backend | go‑dws | Portability | Exploration | Long‑term multi‑backend |
| LLVM backend | go‑dws | Native code | Exploration | Native compilation path |

## 10. Implementation Guidance for Visual Programming in the Browser

Two viable paths exist for visual programming in the browser.

Path A (native DWScript lineage): Use DWScript with JavaScript CodeGen for client‑side logic and Canvas‑based visuals. Maintain strongly typed routines in Pascal, generate readable JavaScript, and interact with the DOM. This approach leverages Pascal clarity and compile‑time safety while benefiting from web APIs.[^4][^5]

Path B (WASM via go‑dws): Embed the go‑dws WASM module in the frontend, leverage the JavaScript API for compile/run workflows, and drive UI via callbacks. Combine modular/hybrid builds and binaryen optimization for performance, and deploy with proper MIME types, caching, compression, CSP, and CORS.[^17][^18][^23]

Table 16 helps decide between the two.

Table 16. Decision guide: JS CodeGen vs go‑dws WASM

| Criterion | JS CodeGen | go‑dws WASM |
|-----------|------------|-------------|
| Maturity | Proven in demos; maintenance unclear | Work‑in‑progress; not production‑ready |
| Ecosystem fit | Pascal‑centric; Delphi integration | Go ecosystem; browser via WASM |
| Features | DOM/JS interop; Canvas demo | Identical semantics; playground; CLI; embedding |
| Performance | Depends on generated JS | WASM ~50–80% native Go; optimization available |
| Deployment | Serve JS; browser‑agnostic | WASM MIME; headers; CSP/CORS; binaryen |
| Risk | Licensing/compliance considerations | API gaps; status; license confirmation pending |

Regardless of path, anchor visual logic in modular, reusable routines and fence UI integration via contracts and callbacks. For event‑heavy interfaces, batch rendering and throttle output streams to avoid DOM churn.

## 11. Risk, Compliance, and Licensing

DWScript is released under MPL 1.1. Integration requires conspicuous credit and source inclusion/modification disclosure under MPL. The repository notes that JavaScript CodeGen is licensed under GPL v3, which can affect projects relying on the transpilation component. Confirm compliance early, isolate GPL components where necessary, and maintain clear attribution and links to sources in distribution artifacts.[^3][^1]

## 12. Appendix: Quick Start, Commands, and References

Onboarding for go‑dws is practical:
- Build the CLI; validate local changes with tests.
- Build and optimize the WASM module via just targets (just wasm; just wasm‑opt).
- Serve the playground locally to test browser integration and API behavior.
- Use the CLI to lex/parse and run scripts, and the JS API to compile once and run many times.

Table 17 summarizes CLI commands.

Table 17. CLI commands cheat sheet

| Command | Purpose |
|---------|--------|
| dwscript run script.dws | Execute a DWScript file |
| dwscript run -e "PrintLn('Hello');" | Evaluate inline code |
| dwscript lex script.dws | Tokenize source and display tokens |
| dwscript parse script.dws | Parse source and display AST |
| dwscript version | Display version information |

For tooling, the Monaco Editor powers the go‑dws playground, enabling VS Code‑like editing, inline diagnostics, and URL‑based sharing via base64‑encoded fragments. This supports lightweight collaboration and rapid iteration without a server.[^19][^27]

Information gaps recap:
- A centralized, current list of the standard library is incomplete.
- Long‑term maintenance status of JavaScript CodeGen post‑2011 is unclear.
- Full version‑specific feature deltas are not consolidated.
- Precise production readiness guidance for go‑dws and definitive licensing confirmation are pending.

These gaps should be tracked as project risks and mitigated with targeted prototyping, license reviews, and explicit validation against workload requirements.[^1][^2][^3][^4]

---

## References

[^1]: DWScript - DelphiTools (Official overview). https://www.delphitools.info/dwscript/  
[^2]: DWScript WebServer in the metered cloud (Server features and architecture). https://www.delphitools.info/2013/08/13/dwscript-webserver-in-the-metered-cloud/  
[^3]: EricGrange/DWScript GitHub repository. https://github.com/EricGrange/DWScript  
[^4]: DWScript to JavaScript (experimental CodeGen). https://www.delphitools.info/2011/07/26/dwscript-to-javascript/  
[^5]: DWScript CodeGen demo: pas2js compiled HTML page (Canvas example). https://delphitools.info/wp-content/uploads/2011/06/pas2js.htm  
[^6]: DWScript Language Wiki (Google Code Archive). https://code.google.com/archive/p/dwscript/wikis/Language.wiki  
[^7]: DWScript Language Reference (Google Code Archive). https://code.google.com/p/dwscript/wiki/Language  
[^8]: DWScript Language Server Protocol (LSP) implementation. https://github.com/CWBudde/DWScript-Language-Server  
[^9]: DWScript Wiki: WebServer documentation. https://code.google.com/p/dwscript/wiki/WebServer  
[^10]: DWScript Wiki: WebEnvironment module. https://code.google.com/p/dwscript/wiki/dwsWebEnvironment  
[^11]: DWScript Wiki: DataBase module. https://code.google.com/p/dwscript/wiki/dwsDataBase  
[^12]: DWScript Wiki: JSON Connector (editor). https://code.google.com/p/dwscript/w/edit/dwsJSONConnector  
[^13]: Stack Overflow: dwscript tag (community Q&A). https://stackoverflow.com/questions/tagged/dwscript  
[^14]: Synopse mORMot forum: HTTP Server / DWScript integration discussion. https://www.synopse.info/forum/viewtopic.php?pid=5745  
[^15]: DelphiTools: dwsJSON search (JSON support in DWScript). https://www.delphitools.info/search/json/  
[^16]: go-dws GitHub Repository. https://github.com/CWBudde/go-dws  
[^17]: WebAssembly Build Guide (BUILD.md). https://github.com/CWBudde/go-dws/blob/main/docs/wasm/BUILD.md  
[^18]: JavaScript API for WebAssembly Module (API.md). https://github.com/CWBudde/go-dws/blob/main/docs/wasm/API.md  
[^19]: Web Playground Documentation (PLAYGROUND.md). https://github.com/CWBudde/go-dws/blob/main/docs/wasm/PLAYGROUND.md  
[^20]: go-dws Go Package Documentation. https://pkg.go.dev/github.com/cwbudde/go-dws/pkg/dwscript  
[^21]: Implementation Plan (PLAN.md). https://github.com/CWBudde/go-dws/blob/main/PLAN.md  
[^22]: Stage 7 Completion Summary (OOP). https://github.com/CWBudde/go-dws/blob/main/docs/stage7-complete.md  
[^23]: WebAssembly Official Site. https://webassembly.org/  
[^24]: Go WebAssembly Wiki. https://github.com/golang/go/wiki/WebAssembly  
[^25]: WebAssembly Binaryen Repository. https://github.com/WebAssembly/binaryen  
[^26]: DWScript Web Playground. https://cwbudde.github.io/go-dws/  
[^27]: Monaco Editor Documentation. https://microsoft.github.io/monaco-editor/