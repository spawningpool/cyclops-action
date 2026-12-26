var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true
    });
};

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/classic/iso.js
var exports_iso = {};
__export(exports_iso, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date2,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/classic/coerce.js
var exports_coerce = {};
__export(exports_coerce, {
  bigint: () => bigint2,
  boolean: () => boolean3,
  date: () => date3,
  number: () => number3,
  string: () => string3
});

// src/chromium.ts
import { execFile } from "node:child_process";
import { access, constants } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, isAbsolute, join as join2, relative as relative2 } from "node:path";
import { promisify } from "node:util";

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array, separator = "|") {
  return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}

class Cached {
  constructor(getter) {
    this._getter = getter;
    this._value = undefined;
  }
  get value() {
    const getter = this._getter;
    if (getter !== undefined) {
      this._value = getter();
      this._getter = undefined;
    }
    return this._value;
  }
}
function cached(getter) {
  return new Cached(getter);
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}
function putProp(target, key, value) {
  if (key in target)
    assignProp(target, key, value);
  else
    target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable)
      continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else
      putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable)
      continue;
    if (desc.get)
      deferProp(target, key, () => source[key]);
    else
      putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin !== undefined && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = /* @__PURE__ */ (() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-3.4028234663852886e38, 3.4028234663852886e38],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  for (const key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key])
      keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({ type: "optional", innerType: value })));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : undefined;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({ type: "nonoptional", innerType: value }));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks ?? []) {
    const d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    const max = d.maximum ?? d.length ?? d.size;
    if (max >= 0)
      caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a;
  for (let i = start;i < issues.length; i++) {
    (_a = issues[i]).schema ?? (_a.schema = inst);
  }
}
function finalizeIssue(iss, ctx, config) {
  var _a;
  const traits = iss.inst?._zod?.traits;
  if (traits?.has("$ZodType")) {
    if (traits.has("$ZodCheck"))
      (_a = iss).schema ?? (_a.schema = iss.inst);
    else
      iss.schema = iss.inst;
  }
  const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : undefined;
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__")
      continue;
    full[k] = iss[k];
  }
  full.path ?? (full.path = []);
  full.message = message;
  if (ctx?.reportInput) {
    full.input = iss.input;
  }
  return full;
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
  const units = str.length;
  if (!highSurrogate.test(str))
    return units;
  let count = units;
  for (let i = 0;i < units - 1; i++) {
    if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    if (desc.get)
      Object.defineProperty(proto, key, { ...desc, enumerable: false });
    else
      defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, { configurable: true, writable: true, enumerable, value });
  return value;
}
function hide(inst, key, value) {
  return own(inst, key, value, false);
}
// @__NO_SIDE_EFFECTS__
function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? undefined : proto;
}
var installing;
var broke = false;
var breaker = {
  configurable: true,
  get() {
    broke = true;
    return;
  }
};
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = undefined;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        if (broke)
          delete this[key];
        else
          Object.defineProperty(this, key, { configurable: true, writable: true, value });
        broke = broke || outer;
        return value;
      } catch (err) {
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto)
    return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      const desc = { configurable: true, writable: true, enumerable, value: undefined };
      Object.defineProperty(this, key, desc);
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/core.js
var _a;
var _zodDesc = { value: undefined, enumerable: false };
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition;
      }
      try {
        return new Definition;
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition;
}
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer, proto, params) {
  const zodProto = {};
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = new Set;
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  const initialized = protoMembers && new WeakSet;
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = undefined;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    if (initialized) {
      const own = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own;
      while (up && up !== ctorProto)
        up = Object.getPrototypeOf(up);
      const target = up ?? own;
      if (!initialized.has(target)) {
        initialized.add(target);
        members(target, protoMembers);
      }
    }
    const proto = _.prototype;
    for (const k in proto) {
      if (!Object.prototype.hasOwnProperty.call(proto, k))
        continue;
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    const inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      inst._zod.deferred = undefined;
    }
    const pp = globalThis.__zod_globalConfig?.postProcessor;
    if (pp)
      pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/errors.js
function _getMessage() {
  const internals = this._zod;
  internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
var _issuesDesc = { value: undefined, enumerable: false };
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  _issuesDesc.value = undefined;
  Object.defineProperty(inst, "message", _messageDesc);
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
      }
    });
  }
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, undefined, {
  Parent: Error
});
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, { value: make(), writable: true, enumerable: true, configurable: true });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              if (terminal)
                curr._errors.push(mapper(issue));
              i++;
              continue;
            }
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: { _errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node = curr[el];
            if (terminal) {
              node._errors.push(mapper(issue));
            }
            curr = node;
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
    const result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise) {
      throw new $ZodAsyncError;
    }
    if (result.issues.length) {
      const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, _params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _parseAsync = (_Err) => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
    let result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      result = await result;
    if (result.issues.length) {
      const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
function failure(Err, issues, ctx) {
  let error;
  return {
    success: false,
    get error() {
      if (!error) {
        error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
        issues = undefined;
        ctx = undefined;
      }
      return error;
    },
    set error(e) {
      error = e;
      issues = undefined;
      ctx = undefined;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = (schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== undefined) {
    if (validator(value) !== COMPILE_INVALID)
      return true;
    if (validator.definite === true && _ctx === undefined)
      return false;
  }
  return validateFallback(schema, value, _ctx);
};
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? { ..._ctx, async: false, abortEarly: true } : { async: false, abortEarly: true };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({ value, issues: [] }, ctx);
  } else {
    result = schema._zod.run({ value, issues: [] }, ctx);
  }
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true, abortEarly: true } : { async: true, abortEarly: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length === 0;
};
var _encode = (_Err) => {
  const parse = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decode = (_Err) => {
  const parse = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _encodeAsync = (_Err) => {
  const parseAsync = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decodeAsync = (_Err) => {
  const parseAsync = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function anchor(source) {
  return new RegExp(`^${source}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const opts = ["Z"];
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const qualified = `${timeSource({ precision: args.precision, seconds: true })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var bigint = /^-?\d+n?$/;
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var _whenHasLength = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.length !== undefined;
};
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units > def.maximum ? codePointLength(input) : units;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = [], closed = {}) {
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const content = this?.content ?? [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join(`
`)}
};`);
    return factory(...Object.values(this.closed));
  }
}

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 6
};

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const defChecks = inst._zod.def.checks;
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            attachSchema(payload.issues, currLen, inst);
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst);
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
});
var toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  const ctx = { async: true };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      const ctx = { async: false };
      try {
        const r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch (_) {}
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = def.pattern ?? anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var URL_BAD_FORMAT = 1;
var URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function")
      return URL.canParse(input);
    new URL(input);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
  hostname.lastIndex = 0;
  return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      const url = validateURL(trimmed, def);
      if (url === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== undefined && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === undefined ? nanoid : nanoidOfLength(def.length));
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
});
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value))
    return false;
  return canParseURL(`http://[${value}]`);
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2)
    return false;
  const [address, prefix] = parts;
  if (!prefix)
    return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix)
    return false;
  if (prefixNum < 0 || prefixNum > 128)
    return false;
  return isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodBigInt = /* @__PURE__ */ $constructor("$ZodBigInt", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = bigint;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = BigInt(payload.value);
      } catch (_) {}
    if (typeof payload.value === "bigint")
      return payload;
    payload.issues.push({
      expected: "bigint",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodDate = /* @__PURE__ */ $constructor("$ZodDate", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) {
      try {
        payload.value = new Date(payload.value);
      } catch (_err) {}
    }
    const input = payload.value;
    const isDate = input instanceof Date;
    const isValidDate = isDate && !Number.isNaN(input.getTime());
    if (isValidDate)
      return payload;
    payload.issues.push({
      expected: "date",
      code: "invalid_type",
      input,
      ...isDate ? { received: "Invalid Date" } : {},
      inst
    });
    return payload;
  };
});
function capSize(inst, size) {
  const caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  const cap = Math.min(...caps.map((c) => c[0]));
  const parse = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (const [max, ch] of sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          payload.issues[start].continue = false;
          attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse(payload, ctx);
  };
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    const proms = [];
    const abortEarly = ctx?.abortEarly;
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        if (abortEarly && result.issues.length !== 0 && aborted(result))
          break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
  capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
  const isPresent = key in input;
  const isOptionalOut = optout === "optional";
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    if (optin !== undefined && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === undefined) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  let seen = 0;
  for (const key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      if (t === "never")
        unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst,
      continue: true
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  const sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    const get = () => {
      const newSh = { ...sh };
      Object.defineProperty(def, "shape", { value: newSh });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", { get });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          assignProp(propValues, key, new Set);
        }
        for (const v of field.values)
          propValues[key].add(v);
        if (field.optin !== undefined)
          propValues[key].add(undefined);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const memo = globalConfig.memoizer;
  const generateFastpass = (shape) => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    const doc = new Doc(["payload", "ctx"], { shape, inst, memo, syms });
    const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema?._zod?.optin;
      const isOptionalIn = optin !== undefined;
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    return doc.compile();
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== undefined) ? "optional" : undefined);
  defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values)) {
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      const patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
function discriminatorMap(def) {
  const map = new Map;
  for (const option of def.options) {
    const values = option._zod.propValues?.[def.discriminator];
    if (!values || values.size === 0)
      throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (const value of values) {
      if (map.has(value)) {
        if (value !== undefined)
          throw new Error(`Duplicate discriminator value "${String(value)}"`);
        map.set(value, null);
      } else {
        map.set(value, option);
      }
    }
  }
  return map;
}
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazyInternal(inst, "propValues", (zod) => {
    const propValues = {};
    let undefinedCount = 0;
    for (const option of zod.def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      if (pv[zod.def.discriminator]?.has(undefined))
        undefinedCount++;
      for (const [k, v] of Object.entries(pv)) {
        if (!Object.prototype.hasOwnProperty.call(propValues, k)) {
          assignProp(propValues, k, new Set);
        }
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    if (!zod.def.unionFallback && undefinedCount > 1)
      propValues[zod.def.discriminator]?.delete(undefined);
    return propValues;
  });
  def.options.forEach((option, i) => {
    const propShape = rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) {
      throw new Error(`Invalid discriminated union option at index "${i}"`);
    }
  });
  const disc = cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const value = input?.[def.discriminator];
    const opt = disc.value.get(value);
    if (opt && (value !== undefined || ctx.direction !== "backward")) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter((value) => disc.value.get(value) !== null),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__"))
      delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__")
        continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  const keyIssues = new Map;
  const collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length) {
      unrecIssue ?? (unrecIssue = iss);
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k))
        keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k))
        unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l"))
      result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r"))
      result.issues.push(iss);
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length)
      result.issues.push({ ...unrecIssue, keys: aggregated });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k))
        result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo = globalConfig.memoizer;
  memo?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          if (key === "__proto__")
            continue;
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input[key];
          } else {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else if (values) {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  defineLazyInternal(inst, "pattern", (zod) => {
    const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values = new Set(def.values);
  inst._zod.values = values;
  defineLazyInternal(inst, "pattern", (zod) => {
    const vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  globalConfig.memoizer?.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    return payload;
  };
});
function handleOptionalResult(payload, result) {
  payload.value = result.issues.length ? undefined : result.value;
  return payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  defineLazyInternal(inst, "values", (zod) => {
    const values = zod.def.innerType._zod.values;
    return values ? new Set([...values, undefined]) : undefined;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === undefined) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      if (result instanceof Promise)
        return result.then((result) => handleOptionalResult(payload, result));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazyInternal(inst, "values", (zod) => {
    return zod.def.innerType._zod.values ? new Set([...zod.def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    if (result.memo)
      payload.memo = true;
    return payload;
  }
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  });
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleCatchResult(payload, result, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  if (!payload.memo)
    payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/memoizer.js
class $ZodCyclicError extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
}
var STATE = "~memo";
var NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap;
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
function isRecursive(inst, stack, resolve) {
  const cached = recursive.get(inst);
  if (cached !== undefined)
    return cached ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check = (child) => {
    if (result !== PROVEN && child?._zod) {
      const answer = isRecursive(child, stack, resolve);
      if (answer > result)
        result = answer;
    }
  };
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
      if (child > answer)
        answer = child;
    }
    return answer;
  };
  const merge = (answer) => {
    if (answer > result)
      result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object": {
      const raw = rawShape(def);
      merge(raw ? shape(raw, true) : ASSUMED);
      check(def.catchall);
      break;
    }
    case "array":
      check(def.element);
      break;
    case "tuple":
      for (const el of def.items)
        check(el);
      check(def.rest);
      break;
    case "record":
    case "map":
      check(def.keyType);
      check(def.valueType);
      break;
    case "set":
      check(def.valueType);
      break;
    case "union":
      for (const el of def.options)
        check(el);
      break;
    case "intersection":
      check(def.left);
      check(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check(def.innerType);
      break;
    case "pipe":
      check(def.in);
      check(def.out);
      break;
    case "function":
      check(def.input);
      check(def.output);
      break;
    case "lazy": {
      const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : undefined);
      merge(inner ? isRecursive(inner, stack, false) : ASSUMED);
      break;
    }
    case "template_literal":
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default: {
      for (const key in def) {
        const desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        const value = desc.value;
        if (!value || typeof value !== "object")
          continue;
        if (value._zod)
          check(value);
        else if (Array.isArray(value))
          for (const el of value)
            check(el);
      }
    }
  }
  stack.delete(inst);
  return settle(inst, result);
}
function settle(inst, answer) {
  if (answer !== ASSUMED)
    recursive.set(inst, answer === PROVEN);
  return answer;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = new WeakMap;
    state.buckets.set(inst, bucket);
  }
  return bucket;
}
var handoff;
var open = [];
var memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket)
      return empty;
    handoff = undefined;
    const entry = { value: empty, issues: null };
    bucket.set(payload.value, entry);
    open.push(entry);
    return empty;
  },
  guard(inst) {
    var _a;
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError;
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _a;
    let isRecursiveInst;
    let rechecked = false;
    let lastCtx;
    let lastBucket;
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === undefined) {
          const walked = isRecursive(inst, new Set, false);
          if (walked === NONE) {
            inst._zod.parse = base;
            if (inst._zod.run === wrapped)
              inst._zod.run = base;
            return base(payload, ctx);
          }
          if (walked === PROVEN || rechecked)
            isRecursiveInst = true;
          else
            rechecked = true;
        }
        const input = payload.value;
        if (!isRef(input))
          return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = { buckets: new WeakMap, backEdges: undefined };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length)
              payload.issues.push(...cloneIssues(hit.issues));
          } else {
            payload.memo = true;
            state.backEdges ?? (state.backEdges = new WeakSet);
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open.length;
        const result = base(payload, ctx);
        handoff = undefined;
        const entry = open.length > depth ? open.pop() : undefined;
        if (result instanceof Promise) {
          return result.then((r) => {
            if (entry)
              entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry)
          entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  const backEdges = ctx[STATE]?.backEdges;
  return backEdges !== undefined && isRef(value) && backEdges.has(value);
}
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/locales/en.js
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    nan: "NaN"
  };
  function getTypeName(type, input) {
    if (type === "number" && typeof input === "number" && !Number.isFinite(input)) {
      return String(input);
    }
    return TypeDictionary[type] ?? type;
  }
  return (issue) => {
    switch (issue.code) {
      case "invalid_type": {
        const expected = getTypeName(issue.expected);
        const receivedType = parsedType(issue.input);
        const received = getTypeName(receivedType, issue.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
      case "too_big": {
        const adj = issue.exact ? "exactly " : issue.inclusive ? "<=" : "<";
        const sizing = getSizing(issue.origin);
        if (sizing)
          return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue.exact ? "exactly " : issue.inclusive ? ">=" : ">";
        const sizing = getSizing(issue.origin);
        if (sizing) {
          return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue.origin}`;
      case "invalid_union":
        if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) {
          const opts = issue.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/registries.js
var _a2;
class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  if (def.checks)
    def.checks = [...def.checks];
  return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class, params) {
  return new Class(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _coercedString(Class, params) {
  return new Class(snapshotChecks({ type: "string", coerce: true, ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class, params) {
  return new Class(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _coercedNumber(Class, params) {
  return new Class(snapshotChecks({ type: "number", coerce: true, checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedBoolean(Class, params) {
  return new Class({
    type: "boolean",
    coerce: true,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedBigint(Class, params) {
  return new Class({
    type: "bigint",
    coerce: true,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _coercedDate(Class, params) {
  return new Class({
    type: "date",
    coerce: true,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
  for (const source of sources) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        assignProp(target, key, source[key]);
      }
    }
  }
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    sharedDefsExtractedFor: undefined,
    sharedEmitDoneFor: undefined,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? undefined
  };
}
function handleUnrepresentable(schema, ctx, json, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return false;
  if (result === undefined || result === "throw")
    throw new Error(message);
  Object.assign(json, result);
  return true;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = undefined;
  ctx.sharedEmitDoneFor = undefined;
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    assignProps(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry[1] === root && !entry[1].schema.id) {
      return { ref: uriPrefix };
    }
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
      }
    }
  }
  if (ctx.external)
    ctx.sharedDefsExtractedFor = ctx.external;
}
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== undefined)
    return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object")
      return;
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string")
        return;
      if (!types.includes(member))
        types.push(member);
    }
  }
  delete schema.anyOf;
  schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = new Set(["type", "properties", "required", "additionalProperties"]);
var UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === undefined || extra === false || typeof extra !== "object" || extra === null)
    return null;
  return Object.keys(extra).length ? extra : null;
}
function foldObjects(members) {
  const objects = [];
  for (const member of members) {
    if (typeof member !== "object" || member.type !== "object")
      return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key))
        return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required = new Set;
  for (const object of objects) {
    for (const key in object.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      const parts = [];
      for (const other of objects) {
        const part = other.properties?.[key] ?? undeclaredConstraint(other);
        if (part === null || part === undefined)
          continue;
        if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)))
          parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (const key of object.required ?? [])
      required.add(key);
  }
  const folded = { type: "object", properties };
  if (required.size)
    folded.required = [...required];
  if (objects.every((object) => object.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object of objects) {
      const constraint = undeclaredConstraint(object);
      if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)))
        constraints.push(constraint);
    }
    if (constraints.length === 1)
      folded.additionalProperties = constraints[0];
    else if (constraints.length > 1)
      folded.additionalProperties = { allOf: constraints };
  }
  return folded;
}
function foldIntersection(json) {
  const allOf = json.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (const key of FOLDABLE_KEYS)
    if (key in json)
      return;
  const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union = unions[0];
    const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));
    if (Object.keys(union).length !== 1)
      return;
    const rest = allOf.filter((m) => m !== union);
    const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  if (!folded)
    return;
  delete json.allOf;
  assignProps(json, folded);
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        assignProps(schema, refSchema);
      }
      assignProps(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry of ctx.seen.entries()) {
        compactTypeUnion(entry[1].def ?? entry[1].schema);
      }
    }
    for (const rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      const carriers = new Map;
      for (const seen of ctx.seen.values()) {
        for (const json of [seen.schema, seen.def]) {
          const allOf = json?.allOf;
          if (!Array.isArray(allOf))
            continue;
          const existing = carriers.get(allOf);
          if (existing)
            existing.push(json);
          else
            carriers.set(allOf, [json]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json of carriers.get(allOf) ?? [])
          foldIntersection(json);
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId)
          delete seen.def.id;
        assignProp(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external)
    ctx.sharedEmitDoneFor = ctx.external;
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  if (agg[key] === undefined || value > agg[key])
    agg[key] = value;
};
var narrowMax = (agg, key, value) => {
  if (agg[key] === undefined || value < agg[key])
    agg[key] = value;
};
var narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []);
  if (!agg.multipleOf.includes(value))
    agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = new Set);
  agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int"))
    agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
var contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern)
      addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url")
      agg.contentEncoding = def.format;
    if (def.local || def.precision === -1)
      agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  const agg = {};
  const def = schema._zod.def;
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (const ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  const bag = schema._zod.bag;
  if (bag.minimum !== undefined)
    narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== undefined)
    narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== undefined)
    narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== undefined)
    narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== undefined)
    addDivisor(agg, bag.multipleOf);
  if (bag.format !== undefined) {
    agg.format ?? (agg.format = bag.format);
    if (bag.format.includes("int"))
      agg.isInt = true;
  }
  if (bag.mime)
    intersectMime(agg, bag.mime);
  for (const pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var exactPatterns = new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url]
]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time" || laxFormat) {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1)
      json.pattern = patternList[0].source;
    else if (patternList.length > 1) {
      json.allOf = [
        ...patternList.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json.type = isInt ? "integer" : "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (multipleOf) {
    const divisors = new Set;
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0)
        divisors.add(Math.abs(divisor));
      else
        handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    const [first, ...rest] = divisors;
    if (first !== undefined)
      json.multipleOf = first;
    if (rest.length)
      json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
  }
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var bigintProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "BigInt cannot be represented in JSON Schema");
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var dateProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Date cannot be represented in JSON Schema");
};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.length === 0) {
    json.not = {};
    return;
  }
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  if (def.values.length === 0) {
    json.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val === "bigint") {
      if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const shape = def.shape;
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json.type = "object";
  json.properties = {};
  for (const key in shape) {
    assignProp(json.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === undefined : field._zod.optout === undefined) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json.required = requiredKeys;
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = processSchema(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
  ctx.intersections.push(allOf);
};
function stringifyKeyNames(bySchema, json, visited) {
  if (json.$ref) {
    if (visited.has(json))
      return json;
    visited.add(json);
    const def = bySchema.get(json)?.def;
    if (!def)
      return json;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json[keyword];
    if (!Array.isArray(branches))
      continue;
    const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    if (mapped.some((branch, i) => branch !== branches[i]))
      json = { ...json, [keyword]: mapped };
  }
  const types = Array.isArray(json.type) ? json.type : [json.type];
  const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
  const values = json.enum ?? (json.const !== undefined ? [json.const] : undefined);
  if (!numericType && !values?.some((v) => typeof v === "number"))
    return json;
  const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
  if (rest.enum)
    rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
  else if (typeof rest.const === "number")
    rest.const = String(rest.const);
  if (!numericType)
    return rest;
  rest.type = "string";
  if (!values)
    rest.pattern = (types.includes("number") ? number : integer).source;
  return rest;
}
var pendingRecords = new WeakMap;
function rewriteKeyNames(ctx) {
  const bySchema = new Map;
  for (const entry of ctx.seen.values()) {
    if (entry.def && !bySchema.has(entry.schema))
      bySchema.set(entry.schema, entry);
  }
  const rewrites = new Map;
  for (const record of pendingRecords.get(ctx) ?? []) {
    const seen = ctx.seen.get(record);
    const names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === true || rewrites.has(names))
      continue;
    const rewritten = stringifyKeyNames(bySchema, names, new Set);
    if (rewritten !== names)
      rewrites.set(names, rewritten);
  }
  if (!rewrites.size)
    return;
  for (const entry of ctx.seen.values()) {
    for (const carrier of [entry.schema, entry.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten)
        carrier.propertyNames = rewritten;
    }
  }
}
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== undefined;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues.map(String);
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var UNREPRESENTABLE_DEFAULT = /* @__PURE__ */ Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint")
      return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable)
    return JSON.parse(serialized);
  handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json.default = value;
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input")
    return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json._prefault = value;
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self) => (mapper) => formatError(self, mapper));
  _lazyMethod(proto, "flatten", (self) => (mapper) => flattenError(self, mapper));
  _lazyMethod(proto, "addIssue", (self) => (issue) => {
    self.issues.push(issue);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self) => (issues) => {
    self.issues.push(...issues);
    self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, undefined, {
  Parent: Error
});

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/classic/parse.js
var parse2 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  if (!globalConfig.localeError)
    config(en_default());
}
function _ensureDefaultMemoizer() {
  if (!globalConfig.memoizer)
    config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta) {
    reg.add(this, meta);
    return this;
  },
  refine(check, params) {
    return this.check(refine(check, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    const cl = this.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(undefined).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  get "~standard"() {
    return hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  },
  parse: function _parse(data, params) {
    return parse2(this, data, params, { callee: _parse });
  },
  parseAsync: async function _parseAsync(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync });
  },
  safeParse(data, params) {
    return safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode(data, params) {
    return encode(this, data, params, { callee: _encode });
  },
  decode: function _decode(data, params) {
    return decode(this, data, params, { callee: _decode });
  },
  encodeAsync: async function _encodeAsync(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync });
  },
  decodeAsync: async function _decodeAsync(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  get description() {
    return globalRegistry.get(this)?.description;
  },
  get _def() {
    return this._zod.def;
  }
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
}, /* @__PURE__ */ derived({
  format: (inst) => aggregateChecks(inst).format ?? null,
  minLength: (inst) => aggregateChecks(inst).minimum ?? null,
  maxLength: (inst) => aggregateChecks(inst).maximum ?? null
}, {
  regex(...args) {
    return this.check(_regex(...args));
  },
  includes(...args) {
    return this.check(_includes(...args));
  },
  startsWith(...args) {
    return this.check(_startsWith(...args));
  },
  endsWith(...args) {
    return this.check(_endsWith(...args));
  },
  min(...args) {
    return this.check(_minLength(...args));
  },
  max(...args) {
    return this.check(_maxLength(...args));
  },
  length(...args) {
    return this.check(_length(...args));
  },
  nonempty(...args) {
    return this.check(_minLength(1, ...args));
  },
  lowercase(params) {
    return this.check(_lowercase(params));
  },
  uppercase(params) {
    return this.check(_uppercase(params));
  },
  trim() {
    return this.check(_trim());
  },
  normalize(...args) {
    return this.check(_normalize(...args));
  },
  toLowerCase() {
    return this.check(_toLowerCase());
  },
  toUpperCase() {
    return this.check(_toUpperCase());
  },
  slugify() {
    return this.check(_slugify());
  }
}));
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function email2(params) {
  return _email(ZodEmail, params);
}
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function uuid2(params) {
  return _uuid(ZodUUID, params);
}
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function url(params) {
  return _url(ZodURL, params);
}
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  inst.isFinite = true;
}, /* @__PURE__ */ derived({
  minValue: (inst) => {
    const { minimum, exclusiveMinimum } = aggregateChecks(inst);
    return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
  },
  maxValue: (inst) => {
    const { maximum, exclusiveMaximum } = aggregateChecks(inst);
    return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
  },
  isInt: (inst) => {
    const { isInt, multipleOf } = aggregateChecks(inst);
    return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
  },
  format: (inst) => aggregateChecks(inst).format ?? null
}, {
  gt(value, params) {
    return this.check(_gt(value, params));
  },
  gte(value, params) {
    return this.check(_gte(value, params));
  },
  min(value, params) {
    return this.check(_gte(value, params));
  },
  lt(value, params) {
    return this.check(_lt(value, params));
  },
  lte(value, params) {
    return this.check(_lte(value, params));
  },
  max(value, params) {
    return this.check(_lte(value, params));
  },
  int(params) {
    return this.check(int(params));
  },
  safe(params) {
    return this.check(int(params));
  },
  positive(params) {
    return this.check(_gt(0, params));
  },
  nonnegative(params) {
    return this.check(_gte(0, params));
  },
  negative(params) {
    return this.check(_lt(0, params));
  },
  nonpositive(params) {
    return this.check(_lte(0, params));
  },
  multipleOf(value, params) {
    return this.check(_multipleOf(value, params));
  },
  step(value, params) {
    return this.check(_multipleOf(value, params));
  },
  finite() {
    return this;
  }
}));
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodBigInt = /* @__PURE__ */ $constructor("ZodBigInt", (inst, def) => {
  $ZodBigInt.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => bigintProcessor(inst, ctx, json, params);
}, /* @__PURE__ */ derived({
  minValue: (inst) => aggregateChecks(inst).minimum ?? null,
  maxValue: (inst) => aggregateChecks(inst).maximum ?? null,
  format: (inst) => aggregateChecks(inst).format ?? null
}, {
  gte(value, params) {
    return this.check(_gte(value, params));
  },
  min(value, params) {
    return this.check(_gte(value, params));
  },
  gt(value, params) {
    return this.check(_gt(value, params));
  },
  lt(value, params) {
    return this.check(_lt(value, params));
  },
  lte(value, params) {
    return this.check(_lte(value, params));
  },
  max(value, params) {
    return this.check(_lte(value, params));
  },
  positive(params) {
    return this.check(_gt(BigInt(0), params));
  },
  negative(params) {
    return this.check(_lt(BigInt(0), params));
  },
  nonpositive(params) {
    return this.check(_lte(BigInt(0), params));
  },
  nonnegative(params) {
    return this.check(_gte(BigInt(0), params));
  },
  multipleOf(value, params) {
    return this.check(_multipleOf(value, params));
  }
}));
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodDate = /* @__PURE__ */ $constructor("ZodDate", (inst, def) => {
  $ZodDate.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => dateProcessor(inst, ctx, json, params);
  inst.min = (value, params) => inst.check(_gte(value, params));
  inst.max = (value, params) => inst.check(_lte(value, params));
}, /* @__PURE__ */ derived({
  minDate: (inst) => {
    const { minimum } = aggregateChecks(inst);
    return minimum ? new Date(minimum) : null;
  },
  maxDate: (inst) => {
    const { maximum } = aggregateChecks(inst);
    return maximum ? new Date(maximum) : null;
  }
}, {}));
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(mergeDefs(this._zod.def, { catchall: undefined }));
  },
  extend(incoming) {
    return extend(this, incoming);
  },
  safeExtend(incoming) {
    return safeExtend(this, incoming);
  },
  merge(other) {
    return merge(this, other);
  },
  pick(mask) {
    return pick(this, mask);
  },
  omit(mask) {
    return omit(this, mask);
  },
  partial(...args) {
    return partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : constantCatch(catchValue)
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/classic/iso.js
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
function date2(params) {
  return _isoDate(ZodISODate, params);
}
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}
// ../../node_modules/.bun/zod@4.6.6/node_modules/zod/v4/classic/coerce.js
function string3(params) {
  return _coercedString(ZodString, params);
}
function number3(params) {
  return _coercedNumber(ZodNumber, params);
}
function boolean3(params) {
  return _coercedBoolean(ZodBoolean, params);
}
function bigint2(params) {
  return _coercedBigint(ZodBigInt, params);
}
function date3(params) {
  return _coercedDate(ZodDate, params);
}
// ../../packages/shared/src/limits.ts
var REPO_PATH_MAX = 512;
var ROUTE_MAX = 512;
var LIMITS = {
  tarballMaxBytes: 200 * 1024 * 1024,
  secretValueMaxChars: 16384,
  sourceMaxEntries: 200000,
  sourceMaxUnpackedBytes: 4 * 1024 * 1024 * 1024,
  scanMaxFiles: 5000,
  scanMaxFileBytes: 256 * 1024,
  repoProfileMaxBytes: 256 * 1024,
  featureMapMaxBytes: 96 * 1024,
  runRecipeMaxBytes: 48 * 1024,
  jobEventMaxBytes: 12 * 1024,
  jobLogMaxLinesPerStep: 1e4,
  loginReasonMaxChars: 500,
  runnerErrorMessageMaxChars: 2000,
  blockedHostMaxChars: 300,
  exploreBlockedMax: 100,
  stepChromiumInstallMaxMs: 4 * 60000,
  stepLogMessageMaxChars: 500,
  snapshotScreenshotMaxBytes: 200 * 1024,
  snapshotTextMaxChars: 24000,
  repairLogTailMaxChars: 16000,
  llmRedactMaxChars: 1e6,
  artifactMaxCount: 400,
  artifactMaxTotalBytes: 2 * 1024 * 1024 * 1024,
  artifactMaxBytes: {
    trace: 300 * 1024 * 1024,
    screenshot: 5 * 1024 * 1024,
    log: 20 * 1024 * 1024
  },
  artifactRetentionDays: 30,
  llmTranscriptRetentionDays: 14,
  maxLlmTokensPerJob: {
    onboard: 200000,
    scan: 300000,
    explore: 2000000,
    suggest: 1e6,
    select: 300000
  },
  explorationWaitingMaxMinutes: 15,
  runnerPollTimeoutMaxSeconds: 60,
  exploreMaxStepsPerFeature: 40,
  exploreMaxMinutesPerFeature: 6,
  repairMaxAttempts: 3,
  validationRuns: 3,
  suggestionsPerFeature: 3,
  suggestionsPerExploration: 40,
  validatingMaxMinutes: 10,
  draftingWaitMaxMinutes: 6,
  selectionWaitMaxSeconds: 90,
  selectionFilesMax: 100,
  selectionTestsMax: 300,
  selectionTestsMin: 3,
  blockedValidationsMax: 3,
  testAttemptMaxMs: 60000,
  suiteAttempts: 2,
  suiteTestMaxMs: 10 * 60000,
  suiteMaxMinutes: 30,
  testRecordingMaxBytes: 30 * 1024 * 1024,
  testRecordingsPerRun: 20,
  healthCheckTimeoutSeconds: 180,
  agentHealthzTimeoutSeconds: 180
};

// ../../packages/shared/src/recipe/shell-quoting.ts
var PLACEHOLDER_AT = /^\$\{secret:([A-Z_][A-Z0-9_]*)\}/;
var HEREDOC_AT = /^<<(-?)[ \t]*(?:'([^'\n]+)'|"([^"\n]+)"|\\(\w+)|(\w+))/;
function unexpandedPlaceholders(command) {
  const scan = new QuoteScan(command);
  return scan.run();
}

class QuoteScan {
  text;
  i = 0;
  found = [];
  pending = [];
  constructor(text) {
    this.text = text;
  }
  run() {
    while (this.i < this.text.length) {
      this.step();
    }
    return this.found;
  }
  step() {
    const c = this.text[this.i] ?? "";
    const rest = this.text.slice(this.i);
    if (c === "\\") {
      this.i += 2;
    } else if (c === "'") {
      this.quoted("'", false);
    } else if (c === '"') {
      this.quoted('"', true);
    } else if (c === "#" && (this.i === 0 || /\s/.test(this.text[this.i - 1] ?? ""))) {
      this.skipTo(`
`);
    } else if (c === `
`) {
      this.i += 1;
      this.heredocBodies();
    } else {
      this.plain(rest);
    }
  }
  plain(rest) {
    if (rest.startsWith("<<<")) {
      this.i += 3;
      return;
    }
    if (rest.startsWith("$((")) {
      this.arithmetic();
      return;
    }
    const heredoc = HEREDOC_AT.exec(rest);
    if (heredoc === null) {
      this.i += 1;
      return;
    }
    const [whole, dash, single, double, escaped, bare] = heredoc;
    const delimiter = single ?? double ?? escaped ?? bare ?? "";
    this.pending.push({ delimiter, quoted: bare === undefined, stripTabs: dash === "-" });
    this.i += whole.length;
  }
  arithmetic() {
    const end = arithmeticEnd(this.text, this.i + 3);
    this.i = end === -1 ? this.i + 2 : end;
  }
  quoted(quote, expands) {
    this.i += 1;
    while (this.i < this.text.length && this.text[this.i] !== quote) {
      if (expands && this.text[this.i] === "\\") {
        this.i += 2;
        continue;
      }
      if (!expands) {
        this.placeholderAt();
      }
      this.i += 1;
    }
    this.i += 1;
  }
  heredocBodies() {
    const heredocs = this.pending;
    this.pending = [];
    for (const heredoc of heredocs) {
      this.heredocBody(heredoc);
    }
  }
  heredocBody(heredoc) {
    while (this.i < this.text.length) {
      const end = this.text.indexOf(`
`, this.i);
      const lineEnd = end === -1 ? this.text.length : end;
      const line = this.text.slice(this.i, lineEnd);
      const delimiter = heredoc.stripTabs ? line.replace(/^\t+/, "") : line;
      if (delimiter === heredoc.delimiter) {
        this.i = lineEnd + 1;
        return;
      }
      if (heredoc.quoted) {
        for (let at = this.i;at < lineEnd; at += 1) {
          this.placeholderAt(at);
        }
      }
      this.i = lineEnd + 1;
    }
  }
  placeholderAt(at = this.i) {
    const name = PLACEHOLDER_AT.exec(this.text.slice(at, at + 140))?.[1];
    if (name !== undefined) {
      this.found.push(name);
    }
  }
  skipTo(char) {
    const at = this.text.indexOf(char, this.i);
    this.i = at === -1 ? this.text.length : at;
  }
}
function arithmeticEnd(text, from) {
  let depth = 0;
  for (let at = from;at < text.length; at += 1) {
    const c = text[at];
    if (c === "'" || c === '"') {
      return -1;
    }
    if (c === "(") {
      depth += 1;
    } else if (c === ")" && depth > 0) {
      depth -= 1;
    } else if (c === ")") {
      return text[at + 1] === ")" ? at + 2 : -1;
    }
  }
  return -1;
}

// ../../packages/shared/src/recipe/placeholders.ts
var PLACEHOLDER = /\$\{secret:([A-Z_][A-Z0-9_]*)\}/g;
var ANY_PLACEHOLDER = /\$\{[a-z]+:[^}]*\}/g;
var ENV_NAME = /^[A-Z_][A-Z0-9_]{0,127}$/;
function secretRefs(text) {
  for (const m of text.matchAll(ANY_PLACEHOLDER)) {
    if (!/^\$\{secret:[A-Z_][A-Z0-9_]*\}$/.test(m[0])) {
      throw new Error(`malformed placeholder ${m[0]}`);
    }
  }
  return [...new Set([...text.matchAll(PLACEHOLDER)].map((m) => m[1] ?? ""))];
}
function commandSecretRefs(command) {
  const names = secretRefs(command);
  const unexpanded = unexpandedPlaceholders(command);
  if (unexpanded.length > 0) {
    throw new Error(`\${secret:${unexpanded[0] ?? ""}} is inside single quotes or a quoted heredoc, ` + "where the shell leaves it unexpanded; use double quotes");
  }
  return names;
}
var SANDBOX_REF = /^\$\{(?:sandbox:(PUBLIC_URL|BROWSER_URL)|service:([^}]+))\}$/;
function sandboxRef(token) {
  const m = SANDBOX_REF.exec(token);
  if (m === null) {
    throw new Error(`${token} is not a sandbox fact a derived value may name`);
  }
  const [, fact, service] = m;
  if (service !== undefined) {
    return { kind: "service", name: service };
  }
  return { kind: "sandbox", fact: fact === "BROWSER_URL" ? "BROWSER_URL" : "PUBLIC_URL" };
}
function sandboxRefs(template) {
  return [...template.matchAll(ANY_PLACEHOLDER)].map(([token]) => sandboxRef(token));
}

// ../../packages/shared/src/scan/feature-map.ts
var FeatureKey = string2().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
var FeatureMapSchema = object({
  features: array(object({
    key: FeatureKey,
    name: string2().max(120),
    description: string2().max(1000),
    routes: array(string2().max(ROUTE_MAX)).max(50),
    priority: _enum(["critical", "high", "normal"]),
    requiresAuth: boolean2(),
    needsKeys: array(string2().regex(ENV_NAME)).max(20),
    destructive: boolean2()
  })).min(1).max(60).refine((features) => new Set(features.map((f) => f.key)).size === features.length, {
    message: "feature keys must be unique"
  })
});

// ../../packages/shared/src/agent/browser.ts
var ContextId = string2().regex(/^ctx-[a-z0-9]{1,16}$/);
var Ref = string2().regex(/^e[0-9]{1,6}$/);
var NavigateCommand = strictObject({
  type: literal("navigate"),
  contextId: ContextId,
  url: string2().max(2048)
});
var ClickCommand = strictObject({
  type: literal("click"),
  contextId: ContextId,
  ref: Ref
});
var FillCommand = strictObject({
  type: literal("fill"),
  contextId: ContextId,
  ref: Ref,
  text: string2().max(1e4)
});
var SelectCommand = strictObject({
  type: literal("select"),
  contextId: ContextId,
  ref: Ref,
  values: array(string2().max(500)).min(1).max(20)
});
var KeyName = string2().regex(/^[A-Za-z0-9+]{1,32}$/);
var PressCommand = strictObject({
  type: literal("press"),
  contextId: ContextId,
  ref: Ref.optional(),
  key: KeyName
});
var SnapshotCommand = strictObject({
  type: literal("snapshot"),
  contextId: ContextId,
  screenshot: boolean2().default(false)
});
var MarkFeatureCommand = strictObject({
  type: literal("mark_feature"),
  contextId: ContextId,
  phase: _enum(["start", "end"]),
  featureKey: FeatureKey
});
var BROWSER_COMMANDS = [
  NavigateCommand,
  ClickCommand,
  FillCommand,
  SelectCommand,
  PressCommand,
  SnapshotCommand,
  MarkFeatureCommand
];
var BlockedRequestSchema = object({
  host: string2(),
  via: _enum(["resolver", "route", "websocket", "service_worker", "new_tab"])
});
var PageStateSchema = object({
  url: string2(),
  title: string2().max(500),
  ariaSnapshot: string2(),
  consoleErrors: array(string2().max(1000)).max(20),
  blocked: array(BlockedRequestSchema).max(50),
  screenshotPng: string2().optional()
});
var ClipMarkSchema = object({
  featureKey: string2(),
  startedAt: exports_iso.datetime(),
  endedAt: exports_iso.datetime(),
  traceActionIdStart: string2(),
  traceActionIdEnd: string2()
});
// ../../packages/shared/src/crc32c.ts
var POLYNOMIAL = 2197175160;
var TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0;n < 256; n += 1) {
    let c = n;
    for (let k = 0;k < 8; k += 1) {
      c = c & 1 ? POLYNOMIAL ^ c >>> 1 : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

class Crc32c {
  crc = 4294967295;
  update(bytes) {
    let crc = this.crc;
    for (const byte of bytes) {
      crc = (TABLE[(crc ^ byte) & 255] ?? 0) ^ crc >>> 8;
    }
    this.crc = crc;
    return this;
  }
  digestBase64() {
    const bytes = new Uint8Array(4);
    new DataView(bytes.buffer).setUint32(0, (this.crc ^ 4294967295) >>> 0, false);
    return btoa(String.fromCharCode(...bytes));
  }
}
var Crc32cSchema = string2().regex(/^[A-Za-z0-9+/]{6}==$/);

// ../../packages/shared/src/recipe/refine.ts
function refinedBy(check) {
  return (text, ctx) => {
    try {
      check(text);
    } catch (error) {
      ctx.addIssue({
        code: "custom",
        message: error instanceof Error ? error.message : String(error)
      });
    }
  };
}

// ../../packages/shared/src/recipe/recipe-paths.ts
var PATH_SEGMENT = /^[\w.@-]{1,100}$/;
function isRepoPath(path) {
  return path.length <= REPO_PATH_MAX && path.split("/").every((s) => s !== ".." && PATH_SEGMENT.test(s));
}
var RelativePath = string2().refine(isRepoPath, "must be a relative path inside the repo, of letters, digits and . _ @ -");
var StepCwd = string2().max(3 * REPO_PATH_MAX, { abort: true }).refine((p) => p.split("/").every((s) => s === ".." || PATH_SEGMENT.test(s)), "must be a relative path of letters, digits and . _ @ -");
var Command = string2().min(1).max(4096, { abort: true }).superRefine(refinedBy(commandSecretRefs));
var StepEnv = record(string2().regex(ENV_NAME), string2().max(4096)).default({});
var RECIPE_NAME = /^[a-z][a-z0-9-]{0,30}$/;
var Port = number2().int().min(1).max(65535);
var Route = string2().startsWith("/").max(ROUTE_MAX);
function joinPath(dir, rel) {
  const parts = [...dir.split("/"), ...rel.replace(/\/$/, "").split("/")];
  const out = [];
  for (const part of parts) {
    if (part === "..") {
      if (out.pop() === undefined) {
        return;
      }
    } else if (part !== ".") {
      if (!PATH_SEGMENT.test(part)) {
        return;
      }
      out.push(part);
    }
  }
  return out.length === 0 ? "." : out.join("/");
}

// ../../packages/shared/src/recipe/processes.ts
var ProcessName = string2().regex(RECIPE_NAME);
var COMMAND_STAGES = ["install", "build", "migrate", "seed"];
var StepId = string2().regex(/^[a-z0-9][a-z0-9-]{0,47}$/);
var RecipeStepSchema = object({
  id: StepId,
  name: string2().max(120),
  run: Command,
  cwd: StepCwd.optional(),
  timeoutSeconds: number2().int().min(5).max(1800).default(600),
  env: StepEnv
});
var MaxRestarts = number2().int().min(0).max(3);
var Consecutive = number2().int().min(1).max(10);
var GraceSeconds = number2().int().min(0).max(120);
var PageCheck = object({
  path: Route.default("/"),
  expectText: string2().min(1).max(200).optional()
});
var ProcessSchema = object({
  name: ProcessName,
  run: Command,
  cwd: StepCwd.optional(),
  port: Port.optional(),
  dependsOn: array(ProcessName).max(8).default([]),
  maxRestarts: MaxRestarts.default(1),
  env: StepEnv
});
var HealthSchema = object({
  process: ProcessName,
  path: Route.default("/"),
  consecutive: Consecutive.default(3),
  graceSeconds: GraceSeconds.default(5),
  page: PageCheck.default({ path: "/" })
});
var HeaderName = string2().regex(/^[A-Za-z0-9-]{1,64}$/);
var TextWithSecrets = (max) => string2().max(max, { abort: true }).superRefine(refinedBy(secretRefs));
var LoopbackUrl = string2().max(2048).regex(/^http:\/\/(?:localhost|127\.0\.0\.1):\d{1,5}(?:\/[^\s${}]*)?$/, "must be http://localhost:<port>/… or http://127.0.0.1:<port>/…, with no placeholder").refine((url) => Port.safeParse(Number(/:(\d+)/.exec(url.slice("http://".length))?.[1])).success, "must name a valid port");
var ShellBootstrap = RecipeStepSchema.extend({ kind: literal("shell") });
var HttpBootstrap = object({
  kind: literal("http"),
  id: StepId,
  name: string2().max(120),
  method: _enum(["GET", "POST", "PUT", "PATCH", "DELETE"]),
  url: LoopbackUrl,
  headers: record(HeaderName, TextWithSecrets(1024)).default({}),
  body: TextWithSecrets(8192).optional(),
  expectStatus: array(number2().int().min(100).max(599)).min(1).max(10).default([200]),
  timeoutSeconds: number2().int().min(5).max(300).default(60)
});
var BootstrapStepSchema = discriminatedUnion("kind", [ShellBootstrap, HttpBootstrap]);

// ../../packages/shared/src/json-bytes.ts
var utf8 = new TextEncoder;
function jsonBytes(value) {
  return utf8.encode(JSON.stringify(value)).length;
}

// ../../packages/shared/src/stored-text.ts
function isStorableText(text) {
  return text.isWellFormed() && !text.includes("\x00");
}
var STORABLE_MESSAGE = "text must be storable in Postgres: no NUL and no lone surrogate";
function holdsOnlyStorableText(value) {
  if (typeof value === "string") {
    return isStorableText(value);
  }
  if (Array.isArray(value)) {
    return value.every(holdsOnlyStorableText);
  }
  if (typeof value === "object" && value !== null) {
    return Object.entries(value).every(([k, v]) => isStorableText(k) && holdsOnlyStorableText(v));
  }
  return true;
}

// ../../packages/shared/src/recipe/env-var.ts
var EnvVarKind = _enum([
  "service",
  "generated",
  "local",
  "known",
  "dummy",
  "derived",
  "required"
]);
var EnvVarSource = _enum([
  "env_example",
  "dotenv",
  "compose",
  "compose_override",
  "dockerfile",
  "code",
  "env_schema",
  "ci_workflow",
  "github_variable",
  "readme",
  "crash_log",
  "user"
]);
var ENV_VALUE_MAX = 4096;
var Base = {
  name: string2().regex(ENV_NAME),
  sources: array(EnvVarSource).min(1),
  neededAtBoot: boolean2(),
  description: string2().max(500).optional()
};
var Inline = strictObject({
  ...Base,
  kind: _enum(["service", "local", "known", "dummy"]),
  value: string2().max(ENV_VALUE_MAX)
});
var Derived = strictObject({
  ...Base,
  kind: literal("derived"),
  template: string2().max(ENV_VALUE_MAX, { abort: true }).superRefine(refinedBy(sandboxRefs))
});
var SecretGenerator = _enum(["hex", "base64", "alphanumeric", "uuid"]);
var Secret = strictObject({
  ...Base,
  kind: literal("generated"),
  generator: SecretGenerator,
  length: number2().int().min(16).max(256).optional()
}).refine((v) => v.generator !== "uuid" || v.length === undefined, {
  message: "a uuid has no length to choose",
  path: ["length"]
});
var Required = strictObject({
  ...Base,
  kind: literal("required"),
  hosts: array(string2().max(253)).max(20).default([]),
  featureKeys: array(string2()).max(50).default([])
});
var EnvVarSchema = discriminatedUnion("kind", [Inline, Derived, Secret, Required]);

// ../../packages/shared/src/recipe/recipe-checks.ts
function directories(recipe) {
  const steps = COMMAND_STAGES.flatMap((stage) => recipe.steps[stage].map((s, i) => ({ path: ["steps", stage, i, "cwd"], cwd: s.cwd })));
  const bootstrap = recipe.steps.bootstrap.flatMap((s, i) => s.kind === "shell" ? [{ path: ["steps", "bootstrap", i, "cwd"], cwd: s.cwd }] : []);
  const processes = recipe.processes.map((p, i) => ({ path: ["processes", i, "cwd"], cwd: p.cwd }));
  return [...steps, ...bootstrap, ...processes];
}
function ownEnvs(recipe) {
  const steps = [...COMMAND_STAGES, "bootstrap"].flatMap((stage) => recipe.steps[stage].flatMap((s, i) => "env" in s ? [{ path: ["steps", stage, i, "env"], env: s.env }] : []));
  return [
    ...steps,
    ...recipe.processes.map((p, i) => ({ path: ["processes", i, "env"], env: p.env }))
  ];
}
function cwdIssues(recipe) {
  return directories(recipe).flatMap(({ path, cwd }) => {
    const joined = joinPath(recipe.workdir, cwd ?? ".");
    return joined !== undefined && isRepoPath(joined) ? [] : [{ path, message: "a cwd, from workdir, must name a repo path" }];
  });
}
function shadowIssues(recipe) {
  let secrets;
  try {
    secrets = recipeSecretNames(recipe);
  } catch {
    return [];
  }
  return ownEnvs(recipe).flatMap(({ path, env }) => Object.keys(env).filter((name) => secrets.includes(name)).map((name) => ({
    path: [...path, name],
    message: `${name} is supplied by the vault; a step may not set it`
  })));
}
function processIssues(recipe) {
  const issues = [];
  const names = recipe.processes.map((p) => p.name);
  recipe.processes.forEach((p, i) => {
    if (names.indexOf(p.name) !== i) {
      issues.push({ path: ["processes", i, "name"], message: `two processes are named ${p.name}` });
    }
    for (const dep of p.dependsOn) {
      if (dep === p.name || !names.includes(dep)) {
        issues.push({ path: ["processes", i, "dependsOn"], message: `no other process ${dep}` });
      }
    }
  });
  if (issues.length === 0 && startOrderOf(recipe.processes) === undefined) {
    issues.push({ path: ["processes"], message: "the processes depend on each other in a cycle" });
  }
  const web = recipe.processes.find((p) => p.name === recipe.health.process);
  if (web?.port === undefined) {
    issues.push({
      path: ["health", "process"],
      message: "must name a process of the recipe that has a port"
    });
  }
  return issues;
}
function envFileIssues(recipe) {
  const known = new Set(recipe.env.map((v) => v.name));
  const paths = recipe.envFiles.map((f) => f.path);
  return recipe.envFiles.flatMap((file, i) => [
    ...paths.indexOf(file.path) === i ? [] : [{ path: ["envFiles", i, "path"], message: `two env files are written to ${file.path}` }],
    ...file.vars.filter((name) => !known.has(name)).map((name) => ({
      path: ["envFiles", i, "vars"],
      message: `${name} is not one of the recipe's env vars`
    }))
  ]);
}
function derivedIssues(recipe) {
  const { services } = recipe;
  const known = services.mode === "managed" ? services.services.map((s) => s.name) : services.mode === "compose" ? services.serviceNames : [];
  return recipe.env.flatMap((v, i) => {
    if (v.kind !== "derived") {
      return [];
    }
    let refs;
    try {
      refs = sandboxRefs(v.template);
    } catch {
      return [];
    }
    return refs.flatMap((ref) => ref.kind === "service" && !known.includes(ref.name) ? [{ path: ["env", i, "template"], message: `no service ${ref.name} in the recipe` }] : []);
  });
}
function recipeIssues(recipe) {
  return [
    ...cwdIssues(recipe),
    ...shadowIssues(recipe),
    ...processIssues(recipe),
    ...envFileIssues(recipe),
    ...derivedIssues(recipe)
  ];
}
function startOrderOf(processes) {
  const ordered = [];
  const left = [...processes];
  while (left.length > 0) {
    const started = new Set(ordered.map((p) => p.name));
    const next = left.findIndex((p) => p.dependsOn.every((d) => started.has(d)));
    if (next === -1) {
      return;
    }
    ordered.push(...left.splice(next, 1));
  }
  return ordered;
}
function placeholderTexts(recipe) {
  const requests = recipe.steps.bootstrap.flatMap((step) => step.kind === "shell" ? [step.run] : [...Object.values(step.headers), step.body ?? ""]);
  return [
    ...COMMAND_STAGES.flatMap((stage) => recipe.steps[stage].map((s) => s.run)),
    ...recipe.processes.map((p) => p.run),
    ...requests
  ];
}
function recipeSecretNames(recipe) {
  const names = new Set;
  for (const v of recipe.env) {
    if (v.kind === "generated" || v.kind === "required") {
      names.add(v.name);
    }
  }
  for (const text of placeholderTexts(recipe)) {
    for (const n of secretRefs(text)) {
      names.add(n);
    }
  }
  if (recipe.testUser.strategy === "seeded") {
    names.add(recipe.testUser.passwordSecret);
  }
  return [...names].sort();
}

// ../../packages/shared/src/recipe/run-recipe.ts
var RECIPE_BOUNDS = {
  env: 200,
  stepsPerStage: 10,
  processes: 8,
  envFiles: 10,
  composeServices: 16,
  composeServiceName: /^[A-Za-z0-9][A-Za-z0-9_.-]{0,62}$/
};
var PIPELINE_STAGES = [
  "fetch_source",
  "setup_runtimes",
  "install",
  "services",
  "build",
  "migrate",
  "seed",
  "start",
  "health_check",
  "bootstrap"
];
var PipelineStage = _enum(PIPELINE_STAGES);
var RuntimeSchema = object({
  name: _enum(["node", "bun", "deno", "python", "ruby", "go", "java", "php"]),
  version: string2().regex(/^[0-9][0-9.x]*$/).max(20)
});
var ServiceImage = string2().regex(/^[a-z0-9]+([._/-][a-z0-9]+)*(:[A-Za-z0-9._-]+)?$/).max(200);
var ManagedServiceSchema = object({
  name: string2().regex(RECIPE_NAME),
  image: ServiceImage,
  port: number2().int().min(1).max(65535),
  env: record(string2().regex(ENV_NAME), string2().max(1024)).default({})
});
var ServicesSchema = discriminatedUnion("mode", [
  object({ mode: literal("none") }),
  object({ mode: literal("managed"), services: array(ManagedServiceSchema).min(1).max(8) }),
  object({
    mode: literal("compose"),
    file: RelativePath,
    serviceNames: array(string2().regex(RECIPE_BOUNDS.composeServiceName)).min(1).max(RECIPE_BOUNDS.composeServices)
  })
]);
var TestUserSchema = discriminatedUnion("strategy", [
  object({
    strategy: literal("seeded"),
    username: string2().max(320),
    passwordSecret: string2().regex(ENV_NAME)
  }),
  object({ strategy: literal("signup") }),
  object({ strategy: literal("provided") })
]);
var PackageManager = _enum([
  "npm",
  "pnpm",
  "yarn",
  "bun",
  "pip",
  "poetry",
  "uv",
  "bundler",
  "composer",
  "none"
]);
var EnvFileSchema = object({
  path: RelativePath,
  vars: array(string2().regex(ENV_NAME)).min(1).max(RECIPE_BOUNDS.env)
});
var stage = (step) => array(step).max(RECIPE_BOUNDS.stepsPerStage);
var RecipeObject = object({
  schemaVersion: literal(2),
  workdir: RelativePath,
  runtimes: array(RuntimeSchema).max(4),
  packageManager: PackageManager,
  services: ServicesSchema,
  env: array(EnvVarSchema).max(RECIPE_BOUNDS.env),
  envFiles: array(EnvFileSchema).max(RECIPE_BOUNDS.envFiles).default([]),
  steps: object({
    install: stage(RecipeStepSchema),
    build: stage(RecipeStepSchema),
    migrate: stage(RecipeStepSchema),
    seed: stage(RecipeStepSchema),
    bootstrap: stage(BootstrapStepSchema).default([])
  }),
  processes: array(ProcessSchema).min(1).max(RECIPE_BOUNDS.processes),
  health: HealthSchema,
  testUser: TestUserSchema
});
var RunRecipeSchema = RecipeObject.refine((recipe) => jsonBytes(recipe) <= LIMITS.runRecipeMaxBytes, {
  message: `a recipe is at most ${LIMITS.runRecipeMaxBytes} bytes of JSON`
}).refine(holdsOnlyStorableText, { message: STORABLE_MESSAGE }).superRefine((recipe, ctx) => {
  for (const issue of recipeIssues(recipe)) {
    ctx.addIssue({ code: "custom", ...issue });
  }
});

// ../../packages/shared/src/agent/control.ts
var HealthzCommand = strictObject({ type: literal("healthz") });
var MIN_TIMEOUT_SECONDS = 5;
var CustomerProcess = {
  run: string2().max(4096),
  cwd: string2().max(REPO_PATH_MAX),
  env: record(string2().regex(ENV_NAME), string2().max(LIMITS.secretValueMaxChars)),
  secretNames: array(string2().regex(ENV_NAME))
};
var RunStepCommand = strictObject({
  type: literal("run_step"),
  stage: PipelineStage,
  stepId: string2().max(48),
  ...CustomerProcess,
  envFiles: array(EnvFileSchema).max(RECIPE_BOUNDS.envFiles).default([]),
  timeoutSeconds: number2().int().min(MIN_TIMEOUT_SECONDS).max(1800)
});
var FetchSourceCommand = strictObject({
  type: literal("fetch_source"),
  url: url().max(8192),
  sizeBytes: number2().int().min(1).max(LIMITS.tarballMaxBytes),
  crc32c: Crc32cSchema,
  stripTopLevel: boolean2(),
  timeoutSeconds: number2().int().min(MIN_TIMEOUT_SECONDS).max(900)
});
var StartServicesCommand = strictObject({
  type: literal("start_services"),
  spec: ServicesSchema,
  timeoutSeconds: number2().int().min(MIN_TIMEOUT_SECONDS).max(900)
});
var StartCommand = strictObject({
  type: literal("start"),
  name: string2().regex(RECIPE_NAME),
  ...CustomerProcess,
  maxRestarts: MaxRestarts
});
var HealthCheckCommand = strictObject({
  type: literal("health_check"),
  process: string2().regex(RECIPE_NAME),
  port: Port,
  path: Route,
  accept: _enum(["2xx", "any"]),
  consecutive: Consecutive,
  graceSeconds: GraceSeconds,
  page: PageCheck.optional(),
  timeoutSeconds: number2().int().min(MIN_TIMEOUT_SECONDS).max(600)
});
var OpenContextCommand = strictObject({
  type: literal("open_context"),
  recorded: boolean2(),
  baseUrl: string2().max(2048),
  allowedHosts: array(string2().max(253)).max(100),
  viewport: object({ width: number2().int(), height: number2().int() }).default({ width: 1280, height: 800 }),
  useStorageState: boolean2()
});
var CloseContextCommand = strictObject({
  type: literal("close_context"),
  contextId: string2()
});
var ExportStorageStateCommand = strictObject({
  type: literal("export_storage_state"),
  contextId: string2()
});
var SetStorageStateCommand = strictObject({
  type: literal("set_storage_state"),
  storageState: string2().max(1e6)
});
var RunSuiteCommand = strictObject({
  type: literal("run_suite"),
  baseUrl: string2().max(2048),
  allowedHosts: array(string2().max(253)).max(100),
  specs: array(object({ key: string2().regex(/^[a-z0-9_]{1,40}$/), source: string2().max(200000) })).min(1).max(500),
  retries: number2().int().min(0).max(2),
  repeatEach: number2().int().min(1).max(5)
});
var UploadCommand = strictObject({
  type: literal("upload"),
  items: array(object({
    name: string2().max(256),
    signedUrl: url().max(8192),
    contentType: string2(),
    crc32c: string2(),
    size: number2().int()
  })).min(1).max(400)
});
var ShutdownCommand = strictObject({ type: literal("shutdown") });
var CONTROL_COMMANDS = [
  HealthzCommand,
  RunStepCommand,
  FetchSourceCommand,
  StartServicesCommand,
  StartCommand,
  HealthCheckCommand,
  OpenContextCommand,
  CloseContextCommand,
  ExportStorageStateCommand,
  SetStorageStateCommand,
  RunSuiteCommand,
  UploadCommand,
  ShutdownCommand
];
// ../../packages/db/src/generated/enums.ts
var AlertChannelKind = {
  slack: "slack",
  pagerduty: "pagerduty"
};
var AlertChannelProblem = {
  disconnected: "disconnected",
  channel_closed: "channel_closed",
  refused: "refused",
  no_answer: "no_answer"
};
var AlertScope = {
  critical_only: "critical_only",
  all: "all"
};
var AlertIncidentKind = {
  test: "test",
  suite: "suite",
  silence: "silence"
};
var ScanStatus = {
  queued: "queued",
  running: "running",
  succeeded: "succeeded",
  failed: "failed"
};
var ExplorationStatus = {
  waiting_for_runner: "waiting_for_runner",
  logging_in: "logging_in",
  exploring: "exploring",
  suggesting: "suggesting",
  completed: "completed",
  failed: "failed",
  canceled: "canceled"
};
var ArtifactKind = {
  trace: "trace",
  screenshot: "screenshot",
  log: "log"
};
var JobKind = {
  onboard: "onboard",
  scan: "scan",
  explore: "explore",
  suggest: "suggest",
  select: "select"
};
var JobStatus = {
  queued: "queued",
  dispatching: "dispatching",
  running: "running",
  succeeded: "succeeded",
  failed: "failed",
  canceled: "canceled"
};
var SandboxVmStatus = {
  requested: "requested",
  provisioning: "provisioning",
  running: "running",
  draining: "draining",
  terminated: "terminated",
  failed: "failed"
};
var PullRequestTests = {
  affected: "affected",
  all: "all"
};
var RecipeSource = {
  detected: "detected",
  repaired: "repaired",
  edited: "edited"
};
var RecipeStatus = {
  draft: "draft",
  verifying: "verifying",
  verified: "verified",
  failed: "failed"
};
var EnvironmentKind = {
  sandbox: "sandbox",
  staging: "staging",
  production: "production"
};
var SecretKind = {
  env_var: "env_var",
  login_username: "login_username",
  login_password: "login_password",
  login_totp: "login_totp",
  storage_state: "storage_state"
};
var SecretSource = {
  user: "user",
  generated: "generated",
  github_sync: "github_sync",
  login_flow: "login_flow"
};
var RunnerTrust = {
  trusted: "trusted",
  untrusted: "untrusted"
};
var RunnerSessionStatus = {
  active: "active",
  ended: "ended",
  expired: "expired"
};
var MemberRole = {
  owner: "owner",
  admin: "admin",
  member: "member"
};
var TestPriority = {
  critical: "critical",
  high: "high",
  normal: "normal"
};
var SuggestionStatus = {
  drafted: "drafted",
  validating: "validating",
  ready: "ready",
  needs_attention: "needs_attention",
  approved: "approved",
  auto_approved: "auto_approved",
  rejected: "rejected"
};
var TestCaseState = {
  active: "active",
  quarantined: "quarantined",
  archived: "archived"
};
var RunTrigger = {
  push: "push",
  pull_request: "pull_request",
  schedule: "schedule",
  manual: "manual",
  other: "other",
  deploy_hook: "deploy_hook",
  github_deployment: "github_deployment"
};
var RunStatus = {
  queued: "queued",
  running: "running",
  passed: "passed",
  failed: "failed",
  errored: "errored",
  canceled: "canceled",
  skipped: "skipped"
};
var RunFailOn = {
  critical: "critical",
  any: "any",
  never: "never"
};
var RunStopReason = {
  app_unreachable: "app_unreachable",
  login_failed: "login_failed",
  signed_out: "signed_out",
  login_secret_missing: "login_secret_missing",
  out_of_time: "out_of_time",
  runner_failed: "runner_failed",
  runner_lost: "runner_lost"
};
var RunCheckOutcome = {
  posted: "posted",
  not_permitted: "not_permitted",
  failed: "failed"
};
var TestResultStatus = {
  passed: "passed",
  flaky: "flaky",
  failed: "failed",
  skipped: "skipped"
};
// ../../packages/shared/src/agent/manifest.ts
var ArtifactManifestEntrySchema = object({
  name: string2().max(256),
  kind: _enum(ArtifactKind),
  contentType: _enum(["application/zip", "image/png", "text/plain"]),
  size: number2().int().min(1),
  crc32c: Crc32cSchema
});
var ArtifactManifestSchema = array(ArtifactManifestEntrySchema).max(LIMITS.artifactMaxCount);
var EXPLORE_MANIFEST_PREFIX = "explore/";
function testTraceName(testCaseVersionId, attempt) {
  return `tests/${testCaseVersionId}/${String(attempt)}/trace.zip`;
}
var TEST_ID = "[a-z0-9_]{1,40}";
var NAME_RULES = [
  {
    kind: "trace",
    pattern: new RegExp(`^${EXPLORE_MANIFEST_PREFIX}trace\\.zip$`),
    type: "application/zip"
  },
  {
    kind: "trace",
    pattern: new RegExp(`^tests/${TEST_ID}/[1-9]/trace\\.zip$`),
    type: "application/zip",
    maxBytes: LIMITS.testRecordingMaxBytes
  },
  {
    kind: "screenshot",
    pattern: new RegExp(`^tests/${TEST_ID}/[1-9]/screenshot-[0-9]{1,2}\\.png$`),
    type: "image/png"
  },
  { kind: "log", pattern: /^logs\/[a-z0-9_-]{1,64}\.log$/, type: "text/plain" }
];
function manifestViolations(entries) {
  const problems = [];
  let total = 0;
  const seen = new Set;
  for (const e of entries) {
    total += e.size;
    if (seen.has(e.name)) {
      problems.push(`duplicate ${e.name}`);
    }
    seen.add(e.name);
    const rule = NAME_RULES.find((r) => r.pattern.test(e.name));
    if (rule?.kind !== e.kind || rule.type !== e.contentType) {
      problems.push(`name/kind/type not allowed: ${e.name}`);
    }
    if (e.size > (rule?.maxBytes ?? LIMITS.artifactMaxBytes[e.kind])) {
      problems.push(`too large: ${e.name}`);
    }
  }
  if (total > LIMITS.artifactMaxTotalBytes) {
    problems.push("total size over cap");
  }
  return problems;
}
// ../../packages/shared/src/agent/protocol.ts
var AgentCommandSchema = discriminatedUnion("type", [
  ...BROWSER_COMMANDS,
  ...CONTROL_COMMANDS
]);
var AgentRequestSchema = object({
  id: uuid2(),
  command: AgentCommandSchema
});
var AgentErrorCode = _enum([
  "bad_request",
  "unknown_ref",
  "navigation_blocked",
  "secret_in_argument",
  "context_not_found",
  "recorded_context_export",
  "step_failed",
  "timeout",
  "browser_crashed",
  "internal"
]);
var AgentErrorSchema = object({ code: AgentErrorCode, message: string2().max(2000) });
var StepResultSchema = object({
  exitCode: number2().int(),
  durationMs: number2().int(),
  manifest: ArtifactManifestSchema
});
var SuiteResultSchema = object({
  tests: array(object({
    key: string2(),
    attempts: array(object({
      attempt: number2().int().min(1),
      status: _enum(["passed", "failed", "timed_out", "skipped"]),
      durationMs: number2().int(),
      error: object({ message: string2().max(4000), stepTitle: string2().max(500).optional() }).optional()
    }))
  })),
  manifest: ArtifactManifestSchema
});
var AgentResults = {
  healthz: object({
    protocol: object({ major: number2(), minor: number2() }),
    playwright: string2()
  }),
  run_step: StepResultSchema,
  fetch_source: object({
    files: number2().int().min(0),
    bytes: number2().int().min(0),
    durationMs: number2().int()
  }),
  start_services: StepResultSchema,
  health_check: object({
    status: number2().int(),
    pageStatus: number2().int().optional(),
    restarts: number2().int().min(0),
    elapsedMs: number2().int()
  }),
  open_context: object({ contextId: string2() }),
  close_context: object({ manifest: ArtifactManifestSchema }),
  export_storage_state: object({ storageState: string2() }),
  run_suite: SuiteResultSchema,
  upload: object({ uploaded: array(string2()) }),
  mark_feature: object({ clip: ClipMarkSchema.optional() }),
  navigate: PageStateSchema,
  click: PageStateSchema,
  fill: PageStateSchema,
  select: PageStateSchema,
  press: PageStateSchema,
  snapshot: PageStateSchema
};
var AgentResponseSchema = discriminatedUnion("ok", [
  object({ id: uuid2(), ok: literal(true), result: unknown() }),
  object({ id: uuid2(), ok: literal(false), error: AgentErrorSchema })
]);
var AgentStreamFrameSchema = object({
  id: uuid2(),
  stream: _enum(["stdout", "stderr"]),
  seq: number2().int().min(0),
  lines: array(string2().max(4000)).max(200)
});
var AgentHelloSchema = object({
  type: literal("hello"),
  protocol: object({ major: number2().int(), minor: number2().int() }),
  agentVersion: string2(),
  playwrightVersion: string2()
});
// ../../packages/shared/src/redaction/encodings.ts
var MIN_SECRET_CHARS = 4;
var BOUNDED_NEEDLE_CHARS = 8;
var B64_PREFIX_SKIP = [0, 2, 3];
function secretNeedles(value) {
  const needles = new Set;
  const add = (needle) => {
    if (needle.length >= MIN_SECRET_CHARS) {
      needles.add(needle);
    }
  };
  const wholes = new Set([value, value.trim()]);
  for (const whole of wholes) {
    if (whole.length < MIN_SECRET_CHARS) {
      continue;
    }
    for (const form of textForms(whole)) {
      add(form);
    }
    for (const form of byteForms(whole)) {
      add(form);
    }
  }
  for (const line of value.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed !== value.trim() && trimmed.length >= BOUNDED_NEEDLE_CHARS) {
      add(trimmed);
      add(jsonEscape(trimmed));
    }
  }
  return needles;
}
function textForms(value) {
  const json = jsonEscape(value);
  const url = [...urlForms(safeEncode2(encodeURIComponent, value)), safeEncode2(encodeURI, value)];
  return [
    value,
    json,
    json.replaceAll("/", "\\/"),
    asciiJsonEscape(value),
    jsonEscape(json),
    ...url,
    ...url.map(lowerPercentHex),
    ...htmlForms(value)
  ];
}
var HTML_ESCAPE_STYLES = [
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" },
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" },
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" },
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&#34;", "'": "&#39;" },
  { "&": "&#38;", "<": "&#60;", ">": "&#62;", '"': "&#34;", "'": "&#39;" },
  { "&": "&#x26;", "<": "&#x3C;", ">": "&#x3E;", '"': "&#x22;", "'": "&#x27;" },
  { "&": "&#x26;", "<": "&#x3c;", ">": "&#x3e;", '"': "&#x22;", "'": "&#x27;" },
  { "&": "&amp;", "<": "&lt;", ">": "&gt;" }
];
function htmlForms(value) {
  return HTML_ESCAPE_STYLES.map((style) => value.replace(/[&<>"']/g, (char) => style[char] ?? char));
}
function byteForms(value) {
  const bytes = Buffer.from(value, "utf8");
  const hex = bytes.toString("hex");
  const standalone = bytes.toString("base64");
  const forms = [
    hex,
    hex.toUpperCase(),
    standalone,
    standalone.replace(/=+$/, ""),
    bytes.toString("base64url"),
    encodeURIComponent(standalone)
  ];
  for (const [offset, skip] of B64_PREFIX_SKIP.entries()) {
    const shifted = Buffer.concat([Buffer.alloc(offset), bytes]).toString("base64url");
    const trailing = (offset + bytes.length) % 3 === 0 ? 0 : 1;
    const middle = shifted.slice(skip, shifted.length - trailing);
    if (middle.length >= BOUNDED_NEEDLE_CHARS) {
      forms.push(middle, middle.replaceAll("-", "+").replaceAll("_", "/"));
    }
  }
  return forms;
}
var URL_ESCAPE_SETS = ["", "!'()~", "!'()*", "!'()*~"];
function urlForms(component) {
  const forms = [];
  for (const set of URL_ESCAPE_SETS) {
    const escaped = component.replace(/[!'()*~]/g, (char) => set.includes(char) ? `%${char.charCodeAt(0).toString(16).toUpperCase()}` : char);
    for (const space of ["%20", "+"]) {
      const spaced = escaped.replaceAll("%20", space);
      forms.push(spaced, spaced.replaceAll("%2F", "/"));
    }
  }
  return forms;
}
function jsonEscape(value) {
  return JSON.stringify(value).slice(1, -1);
}
function asciiJsonEscape(value) {
  return jsonEscape(value).replace(/[\u0080-￿]/g, (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`);
}
function lowerPercentHex(encoded) {
  return encoded.replace(/%[0-9A-F]{2}/g, (escape) => escape.toLowerCase());
}
function safeEncode2(encode, value) {
  try {
    return encode(value);
  } catch {
    return value;
  }
}
// ../../packages/shared/src/redaction/placeholders.ts
var REDACTED_KINDS = [
  "api_key",
  "authorization",
  "aws_access_key_id",
  "aws_secret_access_key",
  "basic_auth",
  "bearer",
  "cookie",
  "github_token",
  "google_api_key",
  "jwt",
  "npm_token",
  "password",
  "private_key",
  "slack_token",
  "stripe_key",
  "token"
];
var secretPlaceholder = (name) => `[SECRET:${name}]`;
function holdsPlaceholder(text) {
  return /\[(?:SECRET|REDACTED):[^\]]*\]/.test(text);
}
function placeholderPattern(names) {
  const secrets = names.length > 0 ? `SECRET:(?:${names.join("|")})|` : "";
  return new RegExp(`\\[(?:${secrets}REDACTED:(?:${REDACTED_KINDS.join("|")}))\\]`, "g");
}
var SECRET_MENTION = /\[SECRET:([A-Za-z0-9_]+)\]/g;
function placeholderPatternIn(text, isName) {
  const named = new Set;
  for (const [, name = ""] of text.matchAll(SECRET_MENTION)) {
    if (isName(name)) {
      named.add(name);
    }
  }
  return placeholderPattern([...named]);
}

// ../../packages/shared/src/redaction/exact-match.ts
var SECRET_NAME = /^[A-Za-z_][A-Za-z0-9_]{0,127}$/;
function assertSecretName(name) {
  if (!SECRET_NAME.test(name)) {
    throw new Error("a secret name must be an environment variable name");
  }
}
function needlePattern(text) {
  const literal = escapeRegExp(text);
  return new RegExp(text.length < BOUNDED_NEEDLE_CHARS ? `(?<![A-Za-z0-9])${literal}(?![A-Za-z0-9])` : literal, "g");
}
function needleOrder(a, b) {
  if (a.length !== b.length) {
    return b.length - a.length;
  }
  return a < b ? -1 : a > b ? 1 : 0;
}
function redactExact(text, needles, placeholders) {
  let segments = split(text, placeholders);
  for (const needle of needles) {
    if (!text.includes(needle.text)) {
      continue;
    }
    segments = segments.flatMap((segment) => segment.frozen || !segment.text.includes(needle.text) ? [segment] : split(segment.text, needle.pattern, needle.placeholder));
  }
  return segments.map((segment) => segment.text).join("");
}
function split(text, pattern, replacement) {
  const out = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > cursor) {
      out.push({ text: text.slice(cursor, match.index), frozen: false });
    }
    out.push({ text: replacement ?? match[0], frozen: true });
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) {
    out.push({ text: text.slice(cursor), frozen: false });
  }
  return out;
}
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&");
}
// ../../packages/shared/src/api/pagination.ts
var CursorQuerySchema = object({
  cursor: string2().max(512).optional(),
  limit: exports_coerce.number().int().min(1).max(100).default(25)
});
function cursorPage(item) {
  return object({
    data: array(item),
    nextCursor: string2().nullable()
  });
}
var InstantSchema = exports_iso.datetime({ offset: false });
// ../../packages/shared/src/git.ts
var CommitShaSchema = string2().regex(/^[0-9a-f]{40}$/);
// ../../packages/shared/src/api/idempotency.ts
var IdempotencyKeySchema = string2().regex(/^[\x21-\x7e]{1,255}$/, "Idempotency-Key must be 1 to 255 printable ASCII characters").optional();
// ../../packages/shared/src/api/problem.ts
var ProblemSchema = object({
  type: string2(),
  title: string2(),
  status: number2().int(),
  detail: string2().optional(),
  instance: string2().optional(),
  errors: array(object({ path: string2(), message: string2() })).optional()
});
var BASE = "https://cyclops.dev/problems/";
var ProblemType = {
  validationFailed: `${BASE}validation-failed`,
  unauthenticated: `${BASE}unauthenticated`,
  forbidden: `${BASE}forbidden`,
  notFound: `${BASE}not-found`,
  conflict: `${BASE}conflict`,
  idempotencyKeyReused: `${BASE}idempotency-key-reused`,
  rateLimited: `${BASE}rate-limited`,
  untrustedRunLimited: `${BASE}untrusted-run-limited`,
  forkRefused: `${BASE}fork-refused`,
  organizationSuspended: `${BASE}organization-suspended`,
  organizationUnverified: `${BASE}organization-unverified`,
  budgetExhausted: `${BASE}budget-exhausted`,
  concurrencyLimitReached: `${BASE}concurrency-limit-reached`,
  runAlreadyActive: `${BASE}run-already-active`,
  recipeNotVerified: `${BASE}recipe-not-verified`,
  requiredSecretsMissing: `${BASE}required-secrets-missing`,
  loginNotSupported: `${BASE}login-not-supported`,
  prodSafeRequired: `${BASE}prod-safe-required`,
  liveKeyConfirmationRequired: `${BASE}live-key-confirmation-required`,
  installationLinkedElsewhere: `${BASE}installation-linked-elsewhere`,
  sourceTooLarge: `${BASE}source-too-large`,
  repositoryEmpty: `${BASE}repository-empty`,
  repositoryAccessLost: `${BASE}repository-access-lost`,
  repositoryAlreadyConnected: `${BASE}repository-already-connected`,
  repositoryNameUnsafe: `${BASE}repository-name-unsafe`
};
// ../../packages/shared/src/api/v1/github.ts
var GitHubSetupQuerySchema = object({
  installation_id: string2().regex(/^[1-9]\d{0,18}$/, "must be a GitHub installation id"),
  setup_action: _enum(["install", "update", "request"]).optional(),
  state: string2().min(1).max(1024),
  code: string2().min(1).max(512)
});
// ../../packages/shared/src/explore/login-config.ts
var LocatorSpecSchema = discriminatedUnion("by", [
  object({ by: literal("role"), role: string2().max(40), name: string2().max(200) }),
  object({ by: literal("label"), label: string2().max(200) }),
  object({ by: literal("placeholder"), placeholder: string2().max(200) }),
  object({ by: literal("css"), css: string2().max(500) })
]);
var LoginConfigSchema = object({
  path: string2().startsWith("/").max(ROUTE_MAX),
  username: LocatorSpecSchema,
  password: LocatorSpecSchema,
  submit: LocatorSpecSchema,
  twoStep: boolean2().default(false),
  success: discriminatedUnion("by", [
    object({ by: literal("url"), pathPrefix: string2().startsWith("/").max(ROUTE_MAX) }),
    object({ by: literal("visible"), locator: LocatorSpecSchema })
  ]),
  sessionTtlMinutes: number2().int().min(5).max(7 * 24 * 60).default(12 * 60)
});

// ../../packages/shared/src/ids.ts
var ID_PREFIX = {
  organization: "org",
  user: "usr",
  apiKey: "key",
  installation: "ins",
  repository: "repo",
  project: "prj",
  recipe: "rcp",
  environment: "env",
  secret: "sec",
  job: "job",
  sandboxVm: "vm",
  scan: "scn",
  exploration: "exp",
  clip: "clp",
  artifact: "art",
  suggestion: "sug",
  testCase: "tc",
  testCaseVersion: "tcv",
  run: "run",
  testResult: "tr",
  alertChannel: "ach",
  alertRule: "arl",
  alertIncident: "ain",
  runnerSession: "rsn"
};
function publicId(entity) {
  const prefix = ID_PREFIX[entity];
  return string2().regex(new RegExp(`^${prefix}_[0-7][0-9abcdefghjkmnpqrstvwxyz]{25}$`), {
    message: `expected a ${prefix}_… id`
  });
}

// ../../packages/shared/src/recipe/live-key.ts
var LIVE_KEY_PATTERNS = [
  {
    kind: "stripe_secret",
    label: "a live Stripe secret key",
    pattern: /\bsk_live_[0-9A-Za-z]{8,}/
  },
  {
    kind: "stripe_restricted",
    label: "a live Stripe restricted key",
    pattern: /\brk_live_[0-9A-Za-z]{8,}/
  },
  { kind: "aws_access_key", label: "an AWS access key id", pattern: /\bAKIA[0-9A-Z]{16}\b/ },
  {
    kind: "github_token",
    label: "a GitHub personal access token",
    pattern: /\bghp_[0-9A-Za-z]{30,}/
  },
  {
    kind: "github_fine_grained_token",
    label: "a GitHub fine-grained token",
    pattern: /\bgithub_pat_[0-9A-Za-z_]{30,}/
  },
  {
    kind: "slack_token",
    label: "a Slack bot or user token",
    pattern: /\bxox[bp]-[0-9A-Za-z-]{10,}/
  },
  {
    kind: "private_key",
    label: "a PEM private key",
    pattern: /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----/
  }
];
function detectLiveKey(value) {
  const hit = LIVE_KEY_PATTERNS.find(({ pattern }) => pattern.test(value));
  return hit === undefined ? null : { kind: hit.kind, label: hit.label };
}

// ../../packages/shared/src/api/v1/environment.ts
var EnvironmentName = string2().regex(/^[a-z0-9][a-z0-9-]{0,31}$/);
var Host = string2().regex(/^(\*\.)?([a-z0-9-]+\.)*[a-z0-9-]+(:\d{1,5})?$/).max(253);
var AppUrl = url({ protocol: /^https$/ }).refine((raw) => {
  const url2 = URL.parse(raw);
  return url2?.username === "" && url2.password === "" && url2.search === "" && url2.hash === "";
}, "must hold no credentials, query or fragment: put credentials in the environment’s secrets").refine((raw) => detectLiveKey(raw) === null, "looks like it holds a live credential").refine((raw) => Host.safeParse(URL.parse(raw)?.host).success, "must have a host an allowlist can name");
var UrlEnvironmentSchema = strictObject({
  name: EnvironmentName,
  baseUrl: AppUrl,
  allowedHosts: array(Host).max(100).optional()
});
var EnvironmentSchema = object({
  id: publicId("environment"),
  projectId: publicId("project"),
  name: string2(),
  kind: _enum(EnvironmentKind),
  baseUrl: url().nullable(),
  allowedHosts: array(Host),
  loginConfig: LoginConfigSchema.nullable(),
  createdAt: InstantSchema
});
var CreateEnvironmentRequestSchema = UrlEnvironmentSchema.extend({
  kind: literal(EnvironmentKind.staging),
  loginConfig: LoginConfigSchema.optional()
});
var UpdateEnvironmentRequestSchema = strictObject({
  allowedHosts: array(Host).max(100).optional(),
  loginConfig: LoginConfigSchema.optional()
});
var SecretViewSchema = object({
  id: publicId("secret"),
  kind: _enum(SecretKind),
  name: string2(),
  source: _enum(SecretSource),
  updatedAt: InstantSchema,
  expiresAt: InstantSchema.nullable()
});
var PutSecretsRequestSchema = strictObject({
  secrets: array(strictObject({
    kind: _enum([SecretKind.env_var, SecretKind.login_username, SecretKind.login_password]),
    name: string2().regex(ENV_NAME),
    value: string2().min(1).max(LIMITS.secretValueMaxChars)
  })).min(1).max(100),
  confirmLive: array(string2().regex(ENV_NAME)).max(100).default([])
});
var UploadDotenvRequestSchema = strictObject({
  content: string2().max(256 * 1024),
  confirmLive: array(string2().regex(ENV_NAME)).max(100).default([])
});
// ../../packages/shared/src/explore/summary.ts
var FeatureOutcomeSchema = _enum([
  "verified",
  "partially_verified",
  "blocked",
  "needs_key",
  "budget",
  "error",
  "skipped"
]);
var ExplorationSummarySchema = object({
  features: array(object({
    featureKey: string2(),
    featureName: string2().max(120),
    outcome: FeatureOutcomeSchema,
    notes: string2().max(2000),
    steps: number2().int()
  })).max(60),
  blocked: array(BlockedRequestSchema).max(LIMITS.exploreBlockedMax),
  instructionLikeText: boolean2().default(false),
  llm: object({ inputTokens: number2().int(), outputTokens: number2().int() })
});

// ../../packages/shared/src/suggest/attempt.ts
var StepFailureReason = _enum([
  "not_found",
  "ambiguous",
  "not_usable",
  "still_visible",
  "wrong_text",
  "wrong_value",
  "wrong_page",
  "already_true",
  "navigation_failed",
  "page_crashed",
  "destructive_action",
  "secret_in_argument",
  "timed_out"
]);
var ATTEMPT_MS_MAX = 60 * 60000;
var TestAttemptSchema = strictObject({
  durationMs: number2().int().min(0).max(ATTEMPT_MS_MAX),
  failure: strictObject({ step: number2().int().min(0).max(40), reason: StepFailureReason }).nullable()
});
var SpecValidationSchema = object({
  attempts: array(TestAttemptSchema).max(LIMITS.validationRuns),
  stable: boolean2(),
  blocked: _enum(["login_failed", "runner_failed"]).nullable(),
  blockedTimes: number2().int().min(0)
});

// ../../packages/shared/src/suggest/steps.ts
var UNIQUE = "{unique}";
function fillUnique(text, value) {
  return text.replaceAll(UNIQUE, value);
}
var STEPS_MAX_BYTES = 40000;
var holdsNoSecret = (text) => !holdsPlaceholder(text) && !text.includes("${");
var text = (max) => string2().min(1).max(max).refine(holdsNoSecret, "a test never holds a secret or a placeholder");
var WithinSchema = strictObject({ role: string2().regex(/^[a-z]{1,40}$/), text: text(200) });
var StepLocatorSchema = discriminatedUnion("by", [
  strictObject({
    by: literal("role"),
    role: string2().regex(/^[a-z]{1,40}$/),
    name: text(200),
    within: WithinSchema.optional()
  }),
  strictObject({ by: literal("text"), text: text(200), within: WithinSchema.optional() })
]);
var Path = string2().startsWith("/").max(ROUTE_MAX).refine(holdsNoSecret);
var locator = StepLocatorSchema;
var StepSchema = discriminatedUnion("kind", [
  strictObject({ kind: literal("goto"), path: Path }),
  strictObject({ kind: literal("click"), locator }),
  strictObject({
    kind: literal("fill"),
    locator,
    value: string2().max(1000).refine(holdsNoSecret)
  }),
  strictObject({
    kind: literal("select"),
    locator,
    values: array(text(500)).min(1).max(20)
  }),
  strictObject({
    kind: literal("press"),
    locator,
    key: KeyName
  }),
  strictObject({ kind: literal("expect_visible"), locator }),
  strictObject({ kind: literal("expect_hidden"), locator }),
  strictObject({ kind: literal("expect_text"), locator, text: text(500) }),
  strictObject({
    kind: literal("expect_value"),
    locator,
    value: string2().max(1000).refine(holdsNoSecret)
  }),
  strictObject({ kind: literal("expect_url"), pathPrefix: Path })
]);
var isCheckStep = (step) => step.kind.startsWith("expect_");
var SpecStepsSchema = array(StepSchema).min(2).max(40).refine((steps) => jsonBytes(steps) <= STEPS_MAX_BYTES, "the steps hold too much text").refine(holdsOnlyStorableText, STORABLE_MESSAGE).refine((steps) => steps[0]?.kind === "goto", "a test starts by opening a page (goto)").refine((steps) => {
  const last = steps.at(-1);
  return last !== undefined && isCheckStep(last);
}, "a test ends with a check (expect_…)").refine((steps) => steps.every((step, i) => step.kind !== "expect_hidden" || seen(step, steps, i)), "an expect_hidden needs an earlier step on the same element, or a typo would pass");
function seen({ locator: gone }, steps, index) {
  const same = JSON.stringify(gone);
  return steps.slice(0, index).some((step) => "locator" in step && step.kind !== "expect_hidden" && JSON.stringify(step.locator) === same);
}
function isPageMatch(url, prefix) {
  const parsed = URL.parse(url);
  if (parsed === null) {
    return false;
  }
  const at = `${parsed.pathname}${parsed.search}${parsed.hash}`;
  return at === prefix || prefix !== "/" && at.startsWith(prefix) && /[/?#]$|^[/?#]/.test(prefix.slice(-1) + at.charAt(prefix.length));
}

// ../../packages/shared/src/runs/selection.ts
var SelectionBasis = _enum([
  "pages",
  "none",
  "shared",
  "unclear",
  "judged",
  "unknown"
]);
var SELECTION_NAMES_MAX = 10;
var NAME_MAX = 200;
var RunSelectionSchema = strictObject({
  basis: SelectionBasis,
  leftOut: number2().int().min(0),
  names: array(string2().max(NAME_MAX)).max(SELECTION_NAMES_MAX),
  total: number2().int().min(0)
});

// ../../packages/shared/src/runner/touched.ts
var ID = ":id";
var REST = ":rest";
var PATH_MAX = 200;
var SEGMENT_MAX = 40;
var PAGES_MAX = 50;
var ENDPOINTS_MAX = 100;
var TouchedPath = string2().startsWith("/").max(PATH_MAX);
var TouchedSchema = strictObject({
  pages: array(TouchedPath).max(PAGES_MAX),
  endpoints: array(strictObject({ method: string2().regex(/^[A-Z]{1,16}$/), path: TouchedPath })).max(ENDPOINTS_MAX),
  truncated: boolean2()
});
var keep = (text) => text;
function normalizeTouched(seen, redact = keep) {
  const pages = [...new Set(seen.pages.map((url) => normalizePath(url, redact)))];
  const endpoints = new Map(seen.endpoints.map(({ method, path: url }) => {
    const path = normalizePath(url, redact);
    return [`${method} ${path}`, { method, path }];
  }));
  return {
    pages: pages.slice(0, PAGES_MAX),
    endpoints: [...endpoints.values()].slice(0, ENDPOINTS_MAX),
    truncated: seen.truncated || pages.length > PAGES_MAX || endpoints.size > ENDPOINTS_MAX
  };
}
function normalizePath(url, redact = keep) {
  const pathname = URL.parse(url, "http://app")?.pathname;
  if (pathname === undefined) {
    return `/${ID}`;
  }
  const raw = pathname.split("/");
  if (redact(pathname) !== raw.map(redact).join("/")) {
    return `/${ID}`;
  }
  const segments = raw.filter((segment) => segment !== "").map((segment) => isPlainWord(segment) && redact(segment) === segment ? segment : ID);
  return joinWithin(segments);
}
function joinWithin(segments) {
  const path = `/${segments.join("/")}`;
  if (path.length <= PATH_MAX) {
    return path;
  }
  let kept = "";
  for (const segment of segments) {
    if (kept.length + segment.length + REST.length + 2 > PATH_MAX) {
      break;
    }
    kept += `/${segment}`;
  }
  return `${kept}/${REST}`;
}
var WORD = /^[\w.~-]+$/;
var UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
function isPlainWord(segment) {
  if (segment === ID || segment === REST) {
    return true;
  }
  return segment.length <= SEGMENT_MAX && WORD.test(segment) && !UUID.test(segment) && !segment.split(/[-_.~]/).some(isId);
}
function isId(part) {
  return /^\d+$/.test(part) || /\d{4}|\d\D+\d/.test(part) || /^(?=.*\d)[\da-f]{8,}$/i.test(part) || /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/.test(part) || isScrambled(part);
}
function isScrambled(part) {
  if (!/^(?=.*[a-z])(?=.*[A-Z])[A-Za-z]{12,}$/.test(part)) {
    return false;
  }
  const words = part.match(/[A-Z]+(?![a-z])|[A-Z]?[a-z]+/g) ?? [];
  const hasNoWord = words.some((word) => /[a-z]/.test(word) && !/[aeiouy]/i.test(word));
  return part.length / words.length < (hasNoWord ? 4 : 2.5);
}

// ../../packages/shared/src/api/v1/run.ts
var ArtifactSchema = object({
  id: publicId("artifact"),
  kind: _enum(ArtifactKind),
  contentType: string2(),
  sizeBytes: number2().int(),
  url: url().nullable(),
  urlExpiresAt: InstantSchema.nullable(),
  expired: boolean2()
});
var Count = number2().int().min(0);
var RunSchema = object({
  id: publicId("run"),
  projectId: publicId("project"),
  environmentId: publicId("environment"),
  environmentName: string2(),
  runnerSessionId: publicId("runnerSession").nullable(),
  trigger: _enum(RunTrigger),
  trust: _enum(RunnerTrust).nullable(),
  status: _enum(RunStatus),
  commitSha: string2().nullable(),
  ref: string2().nullable(),
  failOn: _enum(RunFailOn),
  failsBuild: boolean2(),
  stopReason: _enum(RunStopReason).nullable(),
  stopDetail: string2().nullable(),
  counts: object({
    passed: Count,
    failed: Count,
    quarantinedFailed: Count,
    flaky: Count,
    skipped: Count
  }),
  selection: RunSelectionSchema.nullable(),
  commitCheck: _enum(RunCheckOutcome).nullable(),
  createdAt: InstantSchema,
  startedAt: InstantSchema.nullable(),
  finishedAt: InstantSchema.nullable()
});
var CreateRunRequestSchema = strictObject({ environmentId: publicId("environment") });
var TestResultSchema = object({
  id: publicId("testResult"),
  runId: publicId("run"),
  testCaseId: publicId("testCase"),
  title: string2(),
  priority: _enum(TestPriority),
  testCaseVersion: number2().int().min(1),
  steps: SpecStepsSchema,
  status: _enum(TestResultStatus),
  attempts: array(TestAttemptSchema),
  durationMs: number2().int().min(0),
  quarantined: boolean2(),
  isNew: boolean2(),
  touched: TouchedSchema.nullable(),
  artifacts: array(ArtifactSchema),
  createdAt: InstantSchema
});
var DeployHookRequestSchema = strictObject({
  environmentId: publicId("environment"),
  commitSha: string2().regex(/^[0-9a-f]{7,40}$/).optional()
});
var DeployHookResponseSchema = object({
  runId: publicId("run"),
  status: _enum([RunStatus.queued, RunStatus.skipped])
});

// ../../packages/shared/src/api/v1/exploration.ts
var ClipSchema = object({
  id: publicId("clip"),
  featureKey: string2(),
  featureName: string2(),
  traceActionIdStart: string2(),
  traceActionIdEnd: string2()
});
var ExplorationSchema = object({
  id: publicId("exploration"),
  projectId: publicId("project"),
  environmentId: publicId("environment"),
  jobId: publicId("job").nullable(),
  runnerSessionId: publicId("runnerSession").nullable(),
  status: _enum(ExplorationStatus),
  commitSha: string2().nullable(),
  summary: ExplorationSummarySchema.nullable(),
  failureReason: string2().nullable(),
  clips: array(ClipSchema),
  trace: ArtifactSchema.nullable(),
  createdAt: InstantSchema,
  finishedAt: InstantSchema.nullable()
});
var CreateExplorationRequestSchema = strictObject({
  environmentId: publicId("environment").optional()
});
var SuggestionSchema = object({
  id: publicId("suggestion"),
  explorationId: publicId("exploration"),
  clipId: publicId("clip").nullable(),
  status: _enum(SuggestionStatus),
  title: string2(),
  featureKey: string2(),
  priority: _enum(TestPriority),
  rationale: string2(),
  steps: SpecStepsSchema,
  revision: number2().int(),
  specSource: string2(),
  prodSafeHint: boolean2(),
  validation: SpecValidationSchema.nullable(),
  testCaseId: publicId("testCase").nullable(),
  createdAt: InstantSchema
});
var DecideSuggestionRequestSchema = discriminatedUnion("decision", [
  strictObject({
    decision: literal("approve"),
    revision: number2().int(),
    prodSafe: boolean2().default(false)
  }),
  strictObject({ decision: literal("reject") })
]);
var BulkApproveRequestSchema = strictObject({
  scope: _enum(["critical", "all"]),
  explorationId: publicId("exploration")
});
var BulkApproveResponseSchema = object({ approved: number2().int() });
var EditSuggestionRequestSchema = strictObject({
  revision: number2().int(),
  title: string2().min(1).max(160).refine(holdsOnlyStorableText, STORABLE_MESSAGE).optional(),
  priority: _enum(TestPriority).optional(),
  steps: SpecStepsSchema
});
var TestCaseSchema = object({
  id: publicId("testCase"),
  projectId: publicId("project"),
  title: string2(),
  featureKey: string2(),
  priority: _enum(TestPriority),
  state: _enum(TestCaseState),
  prodSafe: boolean2(),
  approvedByUserId: publicId("user").nullable(),
  flaky: boolean2(),
  currentVersion: number2().int(),
  steps: SpecStepsSchema,
  specSource: string2(),
  recent: array(object({ runId: publicId("run"), status: _enum(TestResultStatus), at: InstantSchema }))
});
var UpdateTestCaseRequestSchema = strictObject({
  state: _enum(TestCaseState).optional(),
  prodSafe: boolean2().optional(),
  approved: boolean2().optional(),
  priority: _enum(TestPriority).optional()
});
// ../../packages/shared/src/job-error.ts
var JobErrorCode = _enum([
  "vm_quota_exhausted",
  "vm_boot_failed",
  "agent_unreachable",
  "transient_api_error",
  "llm_unavailable",
  "execution_superseded",
  "recipe_boot_failed",
  "required_secrets_missing",
  "login_failed",
  "login_not_supported",
  "budget_exhausted",
  "organization_suspended",
  "tarball_too_large",
  "agent_protocol_mismatch",
  "runner_unreachable",
  "session_broken",
  "canceled",
  "internal"
]);
var RETRYABLE_JOB_ERRORS = new Set([
  "vm_quota_exhausted",
  "vm_boot_failed",
  "agent_unreachable",
  "transient_api_error",
  "llm_unavailable"
]);
var JobErrorSchema = object({
  code: JobErrorCode,
  retryable: boolean2(),
  message: string2().max(2000),
  userFix: string2().max(2000).optional(),
  details: record(string2(), union([string2(), array(string2())])).optional()
});

// ../../packages/shared/src/events/job-events.ts
var ev = (type, data) => object({ type: literal(type), data: object(data) });
var JobEventSchema = discriminatedUnion("type", [
  ev("job.status", { status: _enum(JobStatus), attempt: number2().int() }),
  ev("stage.started", { stage: PipelineStage, stepId: string2().optional(), name: string2() }),
  ev("stage.finished", {
    stage: PipelineStage,
    stepId: string2().optional(),
    exitCode: number2().int(),
    durationMs: number2().int()
  }),
  ev("log", {
    stage: PipelineStage,
    stepId: string2(),
    stream: _enum(["stdout", "stderr"]),
    lines: array(string2().max(2000)).max(100)
  }),
  ev("boot.healthy", { url: string2(), elapsedMs: number2().int() }),
  ev("secrets.missing", { names: array(string2()).min(1) }),
  ev("repair.attempt", { attempt: number2().int(), summary: string2().max(2000) }),
  ev("login.result", {
    ok: boolean2(),
    reason: string2().max(LIMITS.loginReasonMaxChars).optional(),
    skipped: literal(true).optional()
  }),
  ev("explore.feature", {
    phase: _enum(["started", "finished", "skipped"]),
    featureKey: string2(),
    featureName: string2(),
    reason: FeatureOutcomeSchema.optional()
  }),
  ev("explore.step", {
    featureKey: string2(),
    tool: string2(),
    target: string2().max(300),
    url: string2().max(2048)
  }),
  ev("explore.frame", { artifactId: string2() }),
  ev("browser.blocked", BlockedRequestSchema.shape),
  ev("suggest.progress", {
    drafted: number2().int(),
    validating: number2().int(),
    ready: number2().int(),
    needsAttention: number2().int()
  }),
  ev("job.failed", { error: JobErrorSchema }),
  ev("job.succeeded", {})
]);

// ../../packages/shared/src/api/v1/job.ts
var JobSchema = object({
  id: publicId("job"),
  projectId: publicId("project"),
  kind: _enum(JobKind),
  recipeId: publicId("recipe").nullable(),
  status: _enum(JobStatus),
  attempts: number2().int(),
  cancelRequested: boolean2(),
  error: JobErrorSchema.nullable(),
  createdAt: InstantSchema,
  startedAt: InstantSchema.nullable(),
  finishedAt: InstantSchema.nullable()
});
var JobEventViewSchema = intersection(JobEventSchema, object({
  eventId: string2().regex(/^\d+$/),
  attempt: number2().int(),
  createdAt: InstantSchema
}));
// ../../packages/shared/src/api/v1/organization.ts
var OrganizationSchema = object({
  id: publicId("organization"),
  name: string2(),
  slug: string2(),
  role: _enum(MemberRole),
  verified: boolean2(),
  suspended: boolean2(),
  personal: boolean2()
});
var MeSchema = object({
  user: object({ id: publicId("user"), name: string2(), email: email2() }),
  organizations: array(OrganizationSchema),
  activeOrganizationId: publicId("organization")
});
var SetActiveOrganizationRequestSchema = strictObject({
  organizationId: publicId("organization")
});
var ApiKeySchema = object({
  id: publicId("apiKey"),
  name: string2(),
  prefix: string2(),
  createdAt: InstantSchema,
  lastUsedAt: InstantSchema.nullable(),
  revokedAt: InstantSchema.nullable()
});
var CreateApiKeyRequestSchema = strictObject({ name: string2().min(1).max(80) });
var CreateApiKeyResponseSchema = object({ apiKey: ApiKeySchema, secret: string2() });
// ../../packages/shared/src/scan/boot-job.ts
var BootLifecycle = _enum(["app_running", "app_in_test_command", "none"]);
var PermissionsBlock = _enum(["absent", "has_id_token", "lacks_id_token"]);
var JOB_ID = /^[A-Za-z_][A-Za-z0-9_-]{0,99}$/;
var MATRIX_KEY = /^[A-Za-z_][A-Za-z0-9_-]{0,63}$/;
var MATRIX_VALUE = /^[A-Za-z0-9_./:@+ -]{1,100}$/;
var TEXT_LINE = /^[^\p{Cc}\p{Cs}\u2028\u2029\uFFFE\uFFFF]*$/u;
var BOOT_JOB_BOUNDS = { triggers: 40, runsOn: 200 };
var BootJobSchema = object({
  workflowPath: string2().max(REPO_PATH_MAX).regex(TEXT_LINE),
  jobId: string2().regex(JOB_ID),
  lifecycle: BootLifecycle,
  url: string2().regex(/^http:\/\/localhost:[0-9]{1,5}$/),
  triggers: array(string2().regex(/^[a-z_]{1,64}$/)).max(BOOT_JOB_BOUNDS.triggers),
  matrix: boolean2(),
  matrixEntry: object({
    key: string2().regex(MATRIX_KEY),
    value: union([string2().regex(MATRIX_VALUE), number2(), boolean2()])
  }).nullable(),
  containerJob: boolean2(),
  permissionsBlock: PermissionsBlock,
  permissionsAt: _enum(["job", "workflow"]).nullable(),
  dispatchInputsSteer: boolean2(),
  runsOn: string2().max(BOOT_JOB_BOUNDS.runsOn).regex(TEXT_LINE),
  runsOnHosted: boolean2()
});

// ../../packages/shared/src/scan/repo-profile.ts
var LoginKind = _enum([
  "password",
  "signup",
  "oauth_only",
  "magic_link",
  "none",
  "unknown"
]);
var PROFILE_BOUNDS = {
  workspaces: 100,
  workspaceName: 214,
  routes: 2000,
  envVarNames: 500,
  workflows: 50,
  dockerFiles: 20
};
var ScanTruncation = _enum([
  "max_files",
  "max_source_files",
  "max_source_bytes",
  "max_read_bytes",
  "max_entries",
  "max_paths",
  "decompressed_bytes",
  "workspace_globs",
  "max_routes",
  "max_workspaces",
  "max_env_names",
  "recipe_env",
  "unsafe_dir",
  "profile_bytes",
  "recipe_bytes"
]);
var RepoProfileSchema = object({
  schemaVersion: literal(1),
  commitSha: CommitShaSchema,
  workspaces: array(object({
    path: string2().max(REPO_PATH_MAX),
    name: string2().max(PROFILE_BOUNDS.workspaceName),
    isWebApp: boolean2(),
    framework: _enum([
      "nextjs",
      "remix",
      "nuxt",
      "sveltekit",
      "vite-react",
      "angular",
      "django",
      "rails",
      "laravel",
      "express",
      "other"
    ]).optional(),
    frameworkVersion: string2().max(40).optional()
  })).max(PROFILE_BOUNDS.workspaces),
  packageManager: PackageManager,
  orm: _enum([
    "prisma",
    "drizzle",
    "typeorm",
    "sequelize",
    "django",
    "activerecord",
    "eloquent",
    "none"
  ]),
  routes: array(object({
    path: string2().max(ROUTE_MAX),
    file: string2().max(REPO_PATH_MAX),
    kind: _enum(["page", "api", "layout"]),
    dynamic: boolean2()
  })).max(PROFILE_BOUNDS.routes),
  login: object({
    kind: LoginKind,
    route: string2().max(ROUTE_MAX).optional(),
    note: string2().max(500).optional()
  }),
  envVarNames: array(object({ name: string2().regex(ENV_NAME), sources: array(EnvVarSource).min(1) })).max(PROFILE_BOUNDS.envVarNames),
  ci: object({
    provider: _enum(["github_actions", "none"]),
    workflows: array(object({
      path: string2().max(REPO_PATH_MAX),
      runsTests: boolean2(),
      runsE2E: boolean2()
    })).max(PROFILE_BOUNDS.workflows),
    bootJob: BootJobSchema.nullable().default(null)
  }),
  docker: object({
    dockerfiles: array(string2().max(REPO_PATH_MAX)).max(PROFILE_BOUNDS.dockerFiles),
    composeFiles: array(string2().max(REPO_PATH_MAX)).max(PROFILE_BOUNDS.dockerFiles)
  }),
  truncated: array(ScanTruncation).max(ScanTruncation.options.length).default([])
}).refine((profile) => jsonBytes(profile) <= LIMITS.repoProfileMaxBytes, {
  message: `a profile is at most ${LIMITS.repoProfileMaxBytes} bytes of JSON`
}).refine(holdsOnlyStorableText, { message: STORABLE_MESSAGE });

// ../../packages/shared/src/api/v1/project.ts
var RepositorySchema = object({
  id: publicId("repository"),
  fullName: string2(),
  defaultBranch: string2(),
  private: boolean2(),
  archived: boolean2()
});
var ProjectSchema = object({
  id: publicId("project"),
  name: string2(),
  repository: RepositorySchema.nullable(),
  autoApproveFuture: boolean2(),
  pullRequestTests: _enum(PullRequestTests),
  sandboxEnvironmentId: publicId("environment").nullable(),
  createdAt: InstantSchema
});
var ProjectName = string2().min(1).max(80);
var CreateProjectRequestSchema = strictObject({
  name: ProjectName,
  repositoryId: publicId("repository").optional(),
  environment: UrlEnvironmentSchema.optional()
}).refine((body) => body.repositoryId === undefined !== (body.environment === undefined), {
  message: "give either repositoryId or environment"
});
var UpdateProjectRequestSchema = strictObject({
  name: ProjectName.optional(),
  autoApproveFuture: boolean2().optional(),
  pullRequestTests: _enum(PullRequestTests).optional()
});
var RecipeVersionSchema = object({
  id: publicId("recipe"),
  version: number2().int(),
  source: _enum(RecipeSource),
  status: _enum(RecipeStatus),
  summary: string2().nullable(),
  createdAt: InstantSchema
});
var RunRecipeViewSchema = object({
  id: publicId("recipe"),
  version: number2().int(),
  source: _enum(RecipeSource),
  status: _enum(RecipeStatus),
  summary: string2().nullable(),
  commitSha: string2(),
  recipe: RunRecipeSchema,
  missingSecrets: array(string2()),
  createdAt: InstantSchema
});
var UpdateRecipeRequestSchema = strictObject({ recipe: RunRecipeSchema });
var ScanViewSchema = object({
  id: publicId("scan"),
  commitSha: string2(),
  status: _enum(ScanStatus),
  repoProfile: RepoProfileSchema.nullable(),
  featureMap: FeatureMapSchema.nullable(),
  createdAt: InstantSchema
});
// ../../packages/shared/src/api/v1/route.ts
var r = (route) => route;
// ../../packages/shared/src/api/v1/ci-step.ts
var CiStepSnippetSchema = object({
  yaml: string2(),
  notes: array(string2()),
  blockers: number2().int().nonnegative()
});
var CiStepSchema = object({
  bootJob: BootJobSchema.nullable(),
  snippet: CiStepSnippetSchema.nullable(),
  unavailable: string2().nullable(),
  secretNames: array(string2())
});

// ../../packages/shared/src/api/v1/routes-platform.ts
var PLATFORM_ROUTES = [
  r({
    method: "GET",
    path: "/v1/me",
    auth: "session",
    summary: "Current user and orgs",
    response: MeSchema
  }),
  r({
    method: "PUT",
    path: "/v1/me/active-organization",
    auth: "session",
    summary: "Choose which of your orgs this session acts for",
    body: SetActiveOrganizationRequestSchema,
    response: MeSchema
  }),
  r({
    method: "GET",
    path: "/v1/api-keys",
    auth: "session",
    summary: "List API keys",
    response: cursorPage(ApiKeySchema)
  }),
  r({
    method: "POST",
    path: "/v1/api-keys",
    auth: "session",
    role: "admin",
    summary: "Create an API key",
    body: CreateApiKeyRequestSchema,
    response: CreateApiKeyResponseSchema
  }),
  r({
    method: "DELETE",
    path: "/v1/api-keys/{id}",
    auth: "session",
    role: "admin",
    summary: "Revoke an API key"
  }),
  r({
    method: "GET",
    path: "/v1/github/install",
    auth: "session",
    role: "admin",
    summary: "Install the GitHub App for this org (302 to GitHub with a signed state)"
  }),
  r({
    method: "GET",
    path: "/v1/github/setup",
    auth: "session",
    role: "admin",
    summary: "GitHub App setup callback: link the installation (302 to the dashboard)"
  }),
  r({
    method: "GET",
    path: "/v1/repositories",
    auth: "either",
    summary: "Repositories visible to the GitHub App",
    response: cursorPage(RepositorySchema)
  }),
  r({
    method: "GET",
    path: "/v1/projects",
    auth: "either",
    summary: "List projects",
    response: cursorPage(ProjectSchema)
  }),
  r({
    method: "POST",
    path: "/v1/projects",
    auth: "session",
    summary: "Create a project: from a repository (snapshot, sandbox, scan job) or a URL only",
    body: CreateProjectRequestSchema,
    response: ProjectSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}",
    auth: "either",
    summary: "Get a project",
    response: ProjectSchema
  }),
  r({
    method: "PATCH",
    path: "/v1/projects/{id}",
    auth: "session",
    summary: "Update a project",
    body: UpdateProjectRequestSchema,
    response: ProjectSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/scans/latest",
    auth: "either",
    summary: "Latest scan: profile + feature map",
    response: ScanViewSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/recipe",
    auth: "either",
    summary: "Current RunRecipe version",
    response: RunRecipeViewSchema
  }),
  r({
    method: "PUT",
    path: "/v1/projects/{id}/recipe",
    auth: "session",
    summary: "Edit the recipe (new version + onboard job)",
    body: UpdateRecipeRequestSchema,
    response: RunRecipeViewSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/ci-step",
    auth: "session",
    summary: "The CI step to add to the job that boots the app",
    response: CiStepSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/recipes",
    auth: "either",
    summary: "Recipe versions, newest first (the repair history)",
    response: cursorPage(RecipeVersionSchema)
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/jobs",
    auth: "either",
    summary: "The project's jobs, newest first",
    response: cursorPage(JobSchema)
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/environments",
    auth: "either",
    summary: "List environments",
    response: cursorPage(EnvironmentSchema)
  }),
  r({
    method: "POST",
    path: "/v1/projects/{id}/environments",
    auth: "session",
    summary: "Add a staging (or preview) URL environment",
    body: CreateEnvironmentRequestSchema,
    response: EnvironmentSchema
  }),
  r({
    method: "PATCH",
    path: "/v1/environments/{id}",
    auth: "session",
    summary: "Edit allowedHosts / login config (audited)",
    body: UpdateEnvironmentRequestSchema,
    response: EnvironmentSchema
  }),
  r({
    method: "GET",
    path: "/v1/environments/{id}/secrets",
    auth: "session",
    summary: "Secret names and metadata — never values",
    response: cursorPage(SecretViewSchema)
  }),
  r({
    method: "PUT",
    path: "/v1/environments/{id}/secrets",
    auth: "session",
    summary: "Write secrets (write-only, audited)",
    body: PutSecretsRequestSchema
  }),
  r({
    method: "POST",
    path: "/v1/environments/{id}/secrets:dotenv",
    auth: "session",
    summary: "Upload a .env file (write-only, audited)",
    body: UploadDotenvRequestSchema
  }),
  r({
    method: "DELETE",
    path: "/v1/environments/{id}/secrets/{secretId}",
    auth: "session",
    summary: "Delete a secret (audited)"
  }),
  r({
    method: "POST",
    path: "/v1/environments/{id}/secrets:sync",
    auth: "github_oidc",
    summary: "GitHub sync workflow posts RSA-OAEP hybrid ciphertext (phase 2)"
  }),
  r({
    method: "GET",
    path: "/v1/jobs/{id}",
    auth: "either",
    summary: "Get a job",
    response: JobSchema
  }),
  r({
    method: "GET",
    path: "/v1/jobs/{id}/events",
    auth: "either",
    summary: "SSE stream of JobEventView (Last-Event-ID resume)"
  }),
  r({
    method: "POST",
    path: "/v1/jobs/{id}/cancel",
    auth: "either",
    summary: "Request cancellation",
    response: JobSchema
  })
];
// ../../packages/shared/src/api/v1/routes-testing.ts
var TESTING_ROUTES = [
  r({
    method: "POST",
    path: "/v1/projects/{id}/explorations",
    auth: "session",
    summary: "Start an exploration of the sandbox",
    body: CreateExplorationRequestSchema,
    response: ExplorationSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/explorations",
    auth: "either",
    summary: "List explorations",
    response: cursorPage(ExplorationSchema)
  }),
  r({
    method: "GET",
    path: "/v1/explorations/{id}",
    auth: "either",
    summary: "Exploration with clips and replay artifacts",
    response: ExplorationSchema
  }),
  r({
    method: "GET",
    path: "/v1/explorations/{id}/frames/{artifactId}",
    auth: "either",
    summary: "A short-lived link to one live-view frame",
    response: ArtifactSchema
  }),
  r({
    method: "GET",
    path: "/v1/explorations/{id}/suggestions",
    auth: "either",
    summary: "Suggestions from an exploration",
    response: cursorPage(SuggestionSchema)
  }),
  r({
    method: "POST",
    path: "/v1/suggestions/{id}/decide",
    auth: "session",
    summary: "Approve or reject one suggestion",
    body: DecideSuggestionRequestSchema,
    response: SuggestionSchema
  }),
  r({
    method: "POST",
    path: "/v1/suggestions:bulk-approve",
    auth: "session",
    summary: "Approve all ready (critical|all)",
    body: BulkApproveRequestSchema,
    response: BulkApproveResponseSchema
  }),
  r({
    method: "PATCH",
    path: "/v1/suggestions/{id}",
    auth: "session",
    summary: "Edit a suggestion (checked again)",
    body: EditSuggestionRequestSchema,
    response: SuggestionSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/test-cases",
    auth: "either",
    summary: "The approved suite",
    response: cursorPage(TestCaseSchema)
  }),
  r({
    method: "PATCH",
    path: "/v1/test-cases/{id}",
    auth: "session",
    summary: "Quarantine/archive, priority, prodSafe and approval (audited)",
    body: UpdateTestCaseRequestSchema,
    response: TestCaseSchema
  }),
  r({
    method: "POST",
    path: "/v1/runs",
    auth: "either",
    summary: "Run the suite against an environment",
    body: CreateRunRequestSchema,
    response: RunSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/runs",
    auth: "either",
    summary: "List runs, newest first",
    response: cursorPage(RunSchema)
  }),
  r({
    method: "GET",
    path: "/v1/runs/{id}",
    auth: "either",
    summary: "Get a run",
    response: RunSchema
  }),
  r({
    method: "GET",
    path: "/v1/runs/{id}/results",
    auth: "either",
    summary: "Results in the order they came, with signed artifact URLs",
    response: cursorPage(TestResultSchema)
  }),
  r({
    method: "POST",
    path: "/v1/hooks/deploy",
    auth: "key",
    summary: "Deploy hook: trigger a run",
    body: DeployHookRequestSchema,
    response: DeployHookResponseSchema
  }),
  r({
    method: "POST",
    path: "/webhooks/github",
    auth: "github_webhook",
    summary: "GitHub App webhooks (delivery row = queue)"
  })
];
// ../../packages/shared/src/runner/protocol.ts
var NO_CONTEXT = { contextId: true };
var Seq = number2().int().min(1).max(1e6);
var UploadTargetSchema = strictObject({
  name: string2().max(256),
  url: url({ protocol: /^https?$/ }).max(4096),
  headers: record(string2().max(128), string2().max(1024))
});
var SuiteTestSchema = strictObject({
  testCaseVersionId: publicId("testCaseVersion"),
  unique: array(string2().regex(/^[a-z0-9]{8,16}$/)).min(1).max(LIMITS.suiteAttempts)
});
var RunTestCommand = strictObject({
  type: literal("run_test"),
  steps: SpecStepsSchema,
  attempts: number2().int().min(1).max(LIMITS.validationRuns),
  suite: SuiteTestSchema.optional()
}).refine(({ attempts, suite }) => suite === undefined || suite.unique.length === attempts, "a suite test has one unique value per attempt");
var RunOutcomeSchema = strictObject({
  status: _enum([RunStatus.passed, RunStatus.failed, RunStatus.errored]),
  failsBuild: boolean2(),
  quarantinedFailed: number2().int().positive().optional(),
  url: url({ protocol: /^https?$/ }).max(2048)
});
var RunnerCommandSchema = discriminatedUnion("type", [
  NavigateCommand.omit(NO_CONTEXT),
  ClickCommand.omit(NO_CONTEXT),
  FillCommand.omit(NO_CONTEXT),
  SelectCommand.omit(NO_CONTEXT),
  PressCommand.omit(NO_CONTEXT),
  SnapshotCommand.omit(NO_CONTEXT),
  MarkFeatureCommand.omit(NO_CONTEXT),
  strictObject({ type: literal("login") }),
  strictObject({ type: literal("finish_recording") }),
  strictObject({
    type: literal("upload"),
    targets: array(UploadTargetSchema).min(1).max(8)
  }),
  RunTestCommand,
  strictObject({
    type: literal("end"),
    reason: string2().max(500),
    run: RunOutcomeSchema.optional()
  })
]);
var SESSION_COMMANDS = ["login", "finish_recording", "upload", "run_test", "end"];
function isBrowserRunnerCommand(command) {
  return !SESSION_COMMANDS.includes(command.type);
}
var RunnerEnvelopeSchema = strictObject({ seq: Seq, command: RunnerCommandSchema });
var RunnerPollResponseSchema = object({
  commands: array(RunnerEnvelopeSchema).max(20)
});
var RunnerErrorCode = _enum([
  "bad_command",
  "navigation_blocked",
  "unknown_ref",
  "secret_in_argument",
  "destructive_action",
  "timeout",
  "browser_error",
  "upload_failed",
  "login_failed",
  "session_broken",
  "app_unreachable",
  "signed_out",
  "login_secret_missing",
  "proxy_broken"
]);
var RunnerResultSchema = discriminatedUnion("outcome", [
  strictObject({
    seq: Seq,
    outcome: literal("ok"),
    page: PageStateSchema.optional(),
    clip: ClipMarkSchema.optional(),
    manifest: ArtifactManifestSchema.optional(),
    attempts: array(TestAttemptSchema).min(1).max(LIMITS.validationRuns).optional(),
    touched: TouchedSchema.optional()
  }),
  strictObject({
    seq: Seq,
    outcome: literal("error"),
    code: RunnerErrorCode,
    message: string2().max(LIMITS.runnerErrorMessageMaxChars),
    page: PageStateSchema.optional()
  })
]);
var RunnerResultAnswerSchema = object({
  accepted: boolean2(),
  failsBuild: boolean2().optional()
});
var RunnerSignInRequestSchema = strictObject({
  environment: string2().min(1).max(64),
  url: url({ protocol: /^https?$/ }).max(2048),
  loginUrl: url({ protocol: /^https?$/ }).max(2048).nullable(),
  allowedHosts: array(string2().max(300)).min(1).max(50),
  runsTests: boolean2().default(false),
  runsSuite: boolean2().default(false),
  failOn: _enum(RunFailOn).default(RunFailOn.critical)
});
var RunnerSignInResponseSchema = object({
  sessionToken: string2(),
  sessionId: publicId("runnerSession"),
  trust: _enum(["trusted", "untrusted"]),
  allowedHosts: array(string2()),
  pollTimeoutSeconds: number2().int().min(1).max(LIMITS.runnerPollTimeoutMaxSeconds),
  expiresAt: exports_iso.datetime()
});

// ../../packages/shared/src/api/v1/routes-runner.ts
var RUNNER_ROUTES = [
  r({
    method: "POST",
    path: "/v1/runner/sessions",
    auth: "github_oidc",
    summary: "Open a runner session from a GitHub Actions OIDC token",
    body: RunnerSignInRequestSchema,
    response: RunnerSignInResponseSchema
  }),
  r({
    method: "GET",
    path: "/v1/runner/commands",
    auth: "runner",
    summary: "Long-poll for the commands after a sequence number",
    response: RunnerPollResponseSchema
  }),
  r({
    method: "POST",
    path: "/v1/runner/results",
    auth: "runner",
    summary: "Post one command's result (idempotent per sequence number)",
    body: RunnerResultSchema,
    response: RunnerResultAnswerSchema
  })
];

// ../../packages/shared/src/api/v1/alert.ts
var AlertChannelSchema = object({
  id: publicId("alertChannel"),
  kind: _enum(AlertChannelKind),
  name: string2(),
  target: string2(),
  problem: _enum(AlertChannelProblem).nullable(),
  lastSentAt: InstantSchema.nullable(),
  createdAt: InstantSchema
});
var CreatePagerDutyChannelRequestSchema = strictObject({
  name: string2().trim().min(1).max(80),
  integrationKey: string2().regex(/^[A-Za-z0-9]{32}$/, "must be a 32-character integration key")
});
var SlackCallbackQuerySchema = object({
  state: string2().min(1).max(1024),
  code: string2().min(1).max(512).optional()
});
var SlackConnectProblem = _enum(["not_set_up", "link_expired", "refused"]);
var RuleSettings = {
  scope: _enum(AlertScope),
  consecutiveFailures: number2().int().min(1).max(10),
  notifyRecovery: boolean2(),
  silentAfterHours: number2().int().min(1).max(720).nullable()
};
var AlertRuleSchema = object({
  id: publicId("alertRule"),
  projectId: publicId("project"),
  projectName: string2(),
  environmentId: publicId("environment"),
  environmentName: string2(),
  channelId: publicId("alertChannel"),
  ...RuleSettings,
  enabled: boolean2()
});
var CreateAlertRuleRequestSchema = strictObject({
  environmentId: publicId("environment"),
  channelId: publicId("alertChannel"),
  scope: RuleSettings.scope.default(AlertScope.critical_only),
  consecutiveFailures: RuleSettings.consecutiveFailures.default(2),
  notifyRecovery: RuleSettings.notifyRecovery.default(true),
  silentAfterHours: RuleSettings.silentAfterHours.default(72)
});
var UpdateAlertRuleRequestSchema = strictObject({ ...RuleSettings, enabled: boolean2() }).partial();
var FiringAlertSchema = object({
  id: publicId("alertIncident"),
  kind: _enum(AlertIncidentKind),
  environmentName: string2(),
  testCase: object({ id: publicId("testCase"), title: string2() }).nullable(),
  runId: publicId("run").nullable(),
  since: InstantSchema
});

// ../../packages/shared/src/api/v1/routes-alerts.ts
var ALERT_ROUTES = [
  r({
    method: "GET",
    path: "/v1/alert-channels",
    auth: "session",
    summary: "List alert channels",
    response: cursorPage(AlertChannelSchema)
  }),
  r({
    method: "GET",
    path: "/v1/alert-channels/slack/install",
    auth: "session",
    role: "admin",
    summary: "Redirect to Slack OAuth"
  }),
  r({
    method: "GET",
    path: "/v1/alert-channels/slack/callback",
    auth: "session",
    role: "admin",
    summary: "Slack sends the person back here: stores the channel they picked (audited)"
  }),
  r({
    method: "POST",
    path: "/v1/alert-channels/pagerduty",
    auth: "session",
    role: "admin",
    summary: "Add a PagerDuty integration key (audited)",
    body: CreatePagerDutyChannelRequestSchema,
    response: AlertChannelSchema
  }),
  r({
    method: "POST",
    path: "/v1/alert-channels/{id}/test",
    auth: "session",
    summary: "Send the channel a test message",
    response: AlertChannelSchema
  }),
  r({
    method: "DELETE",
    path: "/v1/alert-channels/{id}",
    auth: "session",
    role: "admin",
    summary: "Remove a channel (audited)"
  }),
  r({
    method: "GET",
    path: "/v1/alert-rules",
    auth: "session",
    summary: "List alert rules",
    response: cursorPage(AlertRuleSchema)
  }),
  r({
    method: "POST",
    path: "/v1/alert-rules",
    auth: "session",
    summary: "Create an alert rule",
    body: CreateAlertRuleRequestSchema,
    response: AlertRuleSchema
  }),
  r({
    method: "PATCH",
    path: "/v1/alert-rules/{id}",
    auth: "session",
    summary: "Update an alert rule",
    body: UpdateAlertRuleRequestSchema,
    response: AlertRuleSchema
  }),
  r({
    method: "GET",
    path: "/v1/projects/{id}/firing",
    auth: "either",
    summary: "What is failing now, by the project’s alert rules",
    response: cursorPage(FiringAlertSchema)
  })
];

// ../../packages/shared/src/api/v1/routes.ts
var V1_ROUTES = [
  ...PLATFORM_ROUTES,
  ...RUNNER_ROUTES,
  ...TESTING_ROUTES,
  ...ALERT_ROUTES
];
// ../../packages/shared/src/explore/llm-tools.ts
var OMIT = { contextId: true, type: true };
var LLM_TOOLS = {
  navigate: { description: "Go to a URL or a path on the app.", input: NavigateCommand.omit(OMIT) },
  click: {
    description: "Click the element with this ref from the latest snapshot.",
    input: ClickCommand.omit(OMIT)
  },
  fill: { description: "Type text into the field with this ref.", input: FillCommand.omit(OMIT) },
  select: { description: "Choose option values in a select.", input: SelectCommand.omit(OMIT) },
  press: { description: "Press a key, optionally on an element.", input: PressCommand.omit(OMIT) },
  snapshot: {
    description: "Get the current page as an accessibility snapshot.",
    input: strictObject({})
  },
  mark_feature: {
    description: "Mark the start or end of exercising a feature from the feature map.",
    input: MarkFeatureCommand.omit(OMIT)
  },
  done: {
    description: "Finish this feature. Say what you verified, or why you could not.",
    input: strictObject({
      outcome: _enum(["verified", "partially_verified", "blocked", "needs_key"]),
      notes: string2().max(2000)
    })
  }
};
var LLM_TOOL_NAMES = Object.keys(LLM_TOOLS);
// ../../packages/shared/src/recipe/dotenv.ts
var QUOTES = new Set(['"', "'", "`"]);
// ../../packages/shared/src/state/machine.ts
class IllegalTransitionError extends Error {
  machine;
  from;
  to;
  rowId;
  constructor(machine, from, to, rowId) {
    super(`illegal ${machine} transition ${from} → ${to}${rowId === undefined ? "" : ` (${rowId})`}`);
    this.machine = machine;
    this.from = from;
    this.to = to;
    this.rowId = rowId;
    this.name = "IllegalTransitionError";
  }
}
function defineMachine(spec) {
  const terminal = Object.keys(spec.edges).filter((s) => spec.edges[s].length === 0);
  const can = (from, to) => spec.edges[from].includes(to);
  return {
    name: spec.name,
    initial: spec.initial,
    terminal,
    can,
    isTerminal: (state) => terminal.includes(state),
    assert(from, to, rowId) {
      if (!can(from, to)) {
        throw new IllegalTransitionError(spec.name, from, to, rowId);
      }
    }
  };
}

// ../../packages/shared/src/state/exploration.ts
var S = ExplorationStatus;
var STOP = [S.failed, S.canceled];
var explorationMachine = defineMachine({
  name: "exploration",
  initial: [S.waiting_for_runner],
  edges: {
    [S.waiting_for_runner]: [S.logging_in, ...STOP],
    [S.logging_in]: [S.exploring, ...STOP],
    [S.exploring]: [S.suggesting, S.completed, ...STOP],
    [S.suggesting]: [S.completed, ...STOP],
    [S.completed]: [],
    [S.failed]: [],
    [S.canceled]: []
  }
});
// ../../packages/shared/src/state/job.ts
var jobMachine = defineMachine({
  name: "job",
  initial: [JobStatus.queued],
  edges: {
    [JobStatus.queued]: [JobStatus.dispatching, JobStatus.failed, JobStatus.canceled],
    [JobStatus.dispatching]: [
      JobStatus.running,
      JobStatus.queued,
      JobStatus.failed,
      JobStatus.canceled
    ],
    [JobStatus.running]: [
      JobStatus.succeeded,
      JobStatus.failed,
      JobStatus.canceled,
      JobStatus.queued
    ],
    [JobStatus.succeeded]: [],
    [JobStatus.failed]: [],
    [JobStatus.canceled]: []
  }
});
var JOB_POLICY = {
  [JobKind.onboard]: { timeoutMinutes: 20, priority: 10 },
  [JobKind.scan]: { timeoutMinutes: 5, priority: 10 },
  [JobKind.explore]: { timeoutMinutes: 45, priority: 10, maxAttempts: 1 },
  [JobKind.suggest]: { timeoutMinutes: 10, priority: 10, maxAttempts: 2 },
  [JobKind.select]: { timeoutMinutes: 3, priority: 5, maxAttempts: 1 }
};
var RUNNABLE_JOB_KINDS = [
  JobKind.onboard,
  JobKind.scan,
  JobKind.explore,
  JobKind.suggest,
  JobKind.select
];
var SANDBOX_JOB_KINDS = [JobKind.onboard];
var RETRY_MAX_MS = 10 * 60000;
// ../../packages/shared/src/state/run.ts
var R = RunStatus;
var STOP2 = [R.failed, R.errored, R.canceled];
var runMachine = defineMachine({
  name: "run",
  initial: [R.running, R.queued, R.skipped],
  edges: {
    [R.queued]: [R.running, ...STOP2],
    [R.running]: [R.passed, ...STOP2],
    [R.passed]: [],
    [R.failed]: [],
    [R.errored]: [],
    [R.canceled]: [],
    [R.skipped]: []
  }
});
var testCaseMachine = defineMachine({
  name: "test_case",
  initial: [TestCaseState.active],
  edges: {
    [TestCaseState.active]: [TestCaseState.quarantined, TestCaseState.archived],
    [TestCaseState.quarantined]: [TestCaseState.active, TestCaseState.archived],
    [TestCaseState.archived]: [TestCaseState.active]
  }
});
// ../../packages/shared/src/state/run-verdict.ts
function suiteTestStatus(attempts) {
  const last = attempts.at(-1);
  if (last === undefined) {
    return TestResultStatus.skipped;
  }
  if (last.failure !== null) {
    return TestResultStatus.failed;
  }
  return attempts.every(({ failure }) => failure === null) ? TestResultStatus.passed : TestResultStatus.flaky;
}
// ../../packages/shared/src/database-url.ts
var PostgresUrlSchema = url({
  protocol: /^postgres(ql)?$/,
  error: "must be a postgres:// URL"
});
// ../../packages/shared/src/state/recipe.ts
var recipeMachine = defineMachine({
  name: "run_recipe",
  initial: [RecipeStatus.draft],
  edges: {
    [RecipeStatus.draft]: [RecipeStatus.verifying],
    [RecipeStatus.verifying]: [RecipeStatus.verified, RecipeStatus.failed, RecipeStatus.draft],
    [RecipeStatus.verified]: [],
    [RecipeStatus.failed]: [RecipeStatus.verifying]
  }
});
// ../../packages/shared/src/state/sandbox-vm.ts
var sandboxVmMachine = defineMachine({
  name: "sandbox_vm",
  initial: [SandboxVmStatus.requested],
  edges: {
    [SandboxVmStatus.requested]: [
      SandboxVmStatus.provisioning,
      SandboxVmStatus.draining,
      SandboxVmStatus.failed
    ],
    [SandboxVmStatus.provisioning]: [
      SandboxVmStatus.running,
      SandboxVmStatus.draining,
      SandboxVmStatus.failed
    ],
    [SandboxVmStatus.running]: [SandboxVmStatus.draining, SandboxVmStatus.failed],
    [SandboxVmStatus.draining]: [SandboxVmStatus.terminated, SandboxVmStatus.failed],
    [SandboxVmStatus.terminated]: [],
    [SandboxVmStatus.failed]: []
  }
});
// ../../packages/shared/src/state/scan.ts
var scanMachine = defineMachine({
  name: "scan",
  initial: [ScanStatus.queued],
  edges: {
    [ScanStatus.queued]: [ScanStatus.running, ScanStatus.failed],
    [ScanStatus.running]: [ScanStatus.succeeded, ScanStatus.failed],
    [ScanStatus.succeeded]: [],
    [ScanStatus.failed]: []
  }
});
// ../../packages/shared/src/state/suggestion.ts
var S2 = SuggestionStatus;
var suggestionMachine = defineMachine({
  name: "suggestion",
  initial: [S2.drafted],
  edges: {
    [S2.drafted]: [S2.validating],
    [S2.validating]: [S2.ready, S2.needs_attention, S2.drafted],
    [S2.ready]: [S2.approved, S2.auto_approved, S2.rejected, S2.drafted],
    [S2.needs_attention]: [S2.drafted, S2.rejected],
    [S2.approved]: [],
    [S2.auto_approved]: [],
    [S2.rejected]: []
  }
});
// ../../packages/shared/src/suggest/draft.ts
var TestDraftSchema = strictObject({
  title: string2().min(1).max(160),
  priority: _enum(["critical", "high", "normal"]),
  rationale: string2().max(1000),
  steps: SpecStepsSchema,
  prodSafeHint: boolean2()
});
// ../../packages/shared/src/runner/allowed-hosts.ts
var HOST_KEY = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*|\[[0-9a-f:.]+\]):[0-9]{1,5}$/;
var MAX_ALLOWED_HOSTS = 50;
function hostKeyOf(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return null;
  }
  const port = url.port === "" ? url.protocol === "https:" ? "443" : "80" : url.port;
  const key = `${url.hostname.toLowerCase()}:${port}`;
  return HOST_KEY.test(key) ? key : null;
}
function parseWorkflowHosts(url, input) {
  const own = hostKeyOf(url);
  if (own === null) {
    throw new Error("url must be an http or https URL");
  }
  const keys = new Set([own]);
  for (const entry of input.split(/[\s,]+/)) {
    if (entry === "") {
      continue;
    }
    const key = entry.toLowerCase();
    if (!HOST_KEY.test(key)) {
      throw new Error(`allowed-hosts entry "${entry}" must be host:port, with no wildcard`);
    }
    keys.add(key);
  }
  if (keys.size > MAX_ALLOWED_HOSTS) {
    throw new Error(`allowed-hosts may list at most ${MAX_ALLOWED_HOSTS} hosts`);
  }
  return { own, hosts: [...keys] };
}
function narrowAllowedHosts(workflow, limit) {
  return workflow.filter((key) => limit.some((entry) => allows(entry, key)));
}
function allows(entry, key) {
  const [host, port] = splitPort(key);
  const [entryHost, entryPort] = splitPort(entry.toLowerCase());
  if (entryPort !== undefined && entryPort !== port) {
    return false;
  }
  return entryHost.startsWith("*.") ? host.endsWith(entryHost.slice(1)) && host.length > entryHost.length - 1 : host === entryHost;
}
function splitPort(value) {
  const at = value.lastIndexOf(":");
  if (at === -1 || value.endsWith("]")) {
    return [value, undefined];
  }
  return [value.slice(0, at), value.slice(at + 1)];
}
// ../../packages/shared/src/runner/command-time.ts
var SLOW_UPLOAD_BYTES_PER_SECOND = 1e6;
var COMMAND_MAX_MS = {
  browser: 90000,
  login: 5 * 60000,
  finishRecording: 3 * 60000,
  upload: Math.ceil(LIMITS.artifactMaxBytes.trace / SLOW_UPLOAD_BYTES_PER_SECOND) * 1000 + 60000
};
var OTHER_THAN_BROWSER = {
  login: COMMAND_MAX_MS.login,
  finish_recording: COMMAND_MAX_MS.finishRecording,
  upload: COMMAND_MAX_MS.upload
};
// ../../packages/shared/src/runner/trust.ts
var GitHubOidcClaimsSchema = object({
  jti: string2().min(1).max(200),
  repository: string2().regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/),
  repository_id: string2().regex(/^[0-9]{1,20}$/),
  repository_owner_id: string2().regex(/^[0-9]{1,20}$/),
  event_name: string2().min(1).max(64),
  ref: string2().max(512),
  workflow_ref: string2().max(1024),
  job_workflow_ref: string2().max(1024),
  run_id: string2().regex(/^[0-9]{1,20}$/),
  run_attempt: string2().regex(/^[0-9]{1,6}$/),
  head_ref: string2().max(512).optional(),
  base_ref: string2().max(512).optional(),
  sha: string2().regex(/^[0-9a-f]{40}$/),
  check_run_id: string2().regex(/^[0-9]{1,20}$/).optional().catch(undefined)
});
var REFUSED_EVENTS = ["pull_request_target", "workflow_run", "issue_comment"];
var TRUSTED_EVENTS = ["push", "schedule", "workflow_dispatch"];
var REFUSED = new Set(REFUSED_EVENTS);
var TRUSTED = new Set(TRUSTED_EVENTS);
// ../../packages/shared/src/runner/snippet-input.ts
var Inline2 = (max) => string2().min(1).max(max).refine((s) => !s.includes("${{"), "must not contain a ${{ }} expression").refine((s) => TEXT_LINE.test(s), "must be one line of text");
var HealthUrl = string2().max(2048).regex(/^http:\/\/(?:localhost|127\.0\.0\.1):[0-9]{1,5}(?:\/[A-Za-z0-9._~/-]*)?$/);
var ShellLines = string2().max(8192).refine((s) => s.split(`
`).every((line) => Inline2(8192).safeParse(line).success), "must be lines of text with no ${{ }} expression");
var StartFragmentSchema = object({
  command: Inline2(4096),
  healthUrl: HealthUrl,
  testUser: object({ command: ShellLines }).optional()
});
var ApiOrigin = string2().max(2048).refine(isApiOrigin, "must be an https origin (or http://localhost), with no path").transform((value) => new URL(value).origin);
function isApiOrigin(value) {
  const url = URL.parse(value);
  if (url === null) {
    return false;
  }
  const secure = url.protocol === "https:" || url.protocol === "http:" && url.hostname === "localhost";
  return secure && value.replace(/\/$/, "").toLowerCase() === url.origin;
}
var SecretName = string2().regex(ENV_NAME).refine((n) => !n.startsWith("GITHUB_"), "GitHub secret names cannot start with GITHUB_");
var StepSnippetInputSchema = object({
  bootJob: BootJobSchema,
  actionRef: object({
    sha: string2().regex(/^[0-9a-f]{40}$/, "the action is pinned by its full commit SHA"),
    version: string2().regex(/^[0-9]{1,4}\.[0-9]{1,4}\.[0-9]{1,4}(?:-[0-9A-Za-z.]{1,40})?$/)
  }),
  apiUrl: ApiOrigin,
  environment: Inline2(64),
  url: Inline2(2048).refine((u) => hostKeyOf(u) !== null, "must be an http or https URL"),
  loginUrl: Inline2(2048).nullable(),
  loginUsername: Inline2(320).nullable(),
  allowedHosts: array(string2().max(260)).max(49),
  secretNames: array(SecretName).max(50),
  start: StartFragmentSchema.optional()
}).superRefine((input, ctx) => {
  try {
    parseWorkflowHosts(input.url, input.allowedHosts.join(","));
  } catch (error) {
    ctx.addIssue({ code: "custom", path: ["allowedHosts"], message: String(error) });
  }
  if (input.loginUrl !== null && !sameOrigin(input.url, input.loginUrl)) {
    ctx.addIssue({
      code: "custom",
      path: ["loginUrl"],
      message: "must be a path or share the url origin"
    });
  }
});
function sameOrigin(url, loginUrl) {
  if (loginUrl.startsWith("/")) {
    return !loginUrl.startsWith("//");
  }
  try {
    return new URL(loginUrl).origin === new URL(url).origin;
  } catch {
    return false;
  }
}

// ../../packages/shared/src/runner/snippet-notes.ts
var ID_TOKEN = "`id-token: write` lets every step in this job request a GitHub OIDC token for this " + "repository. It grants no access to the repository by itself, but any cloud role that " + "trusts this repository's tokens would accept one. If your team withholds it from " + "pull-request jobs, put the step in a job that runs only on push, schedule or " + "workflow_dispatch: those are the only runs Cyclops trusts anyway.";
var REUSABLE = "This workflow is reusable (`workflow_call`): a run it serves carries its caller's event, " + "so Cyclops trusts it only when the caller is a push, schedule or workflow_dispatch run on " + "this repository's default branch.";
// ../../packages/shared/src/state/runner-session.ts
var runnerSessionMachine = defineMachine({
  name: "runner_session",
  initial: [RunnerSessionStatus.active],
  edges: {
    [RunnerSessionStatus.active]: [RunnerSessionStatus.ended, RunnerSessionStatus.expired],
    [RunnerSessionStatus.ended]: [],
    [RunnerSessionStatus.expired]: []
  }
});
// ../../packages/shared/src/explore/sign-out.ts
var SIGN_OUT_PATH = /\/(?:sign[-_]?out|log[-_]?(?:out|off))(?![\p{L}\p{N}])/iu;
function isSignOutPath(pathname) {
  return SIGN_OUT_PATH.test(pathname);
}
// src/chromium-digest.ts
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readdir } from "node:fs/promises";
import { join, relative } from "node:path";
import { pipeline } from "node:stream/promises";
var CHROMIUM_DIGESTS = {
  "linux-x64": "a04f46b75984a7a9820304df2ff6872ed0db72d3a97cd7a85e96cfd5477c8192",
  "linux-arm64": "30441fbedaec625a1263abb44828b171853250054c06764d88027c35f8ad7517",
  "darwin-x64": "ee36f20e18ebc8843adb0a3ef6a9cea494d0076e2bf9eee731dc7bf43089dad8",
  "darwin-arm64": "8806f9790323f0c5c2be13f9fcf51f0d52f04031925b20c75e1dfe84c5b7543d"
};
async function directoryDigest(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => !entry.isDirectory()).map((entry) => join(entry.parentPath, entry.name)).sort();
  const digest = createHash("sha256");
  for (const file of files) {
    const bytes = createHash("sha256");
    await pipeline(createReadStream(file), bytes);
    digest.update(`${relative(dir, file)}\x00${bytes.digest("hex")}
`);
  }
  return digest.digest("hex");
}

// src/chromium.ts
var BROWSERS_DIR = "cyclops-browsers";
var FIND_TIMEOUT_MS = 30000;
var FIND_SCRIPT = `const { registry } = require(process.argv[1]);
process.stdout.write(registry.registry.findExecutable('chromium-headless-shell').executablePath());`;
var execNode = promisify(execFile);
async function installChromium(input) {
  const packageDir = input.packageDir ?? playwrightCoreDir();
  const browsersPath = join2(input.workDir, BROWSERS_DIR);
  const env = {
    PATH: input.env.PATH,
    HOME: input.env.HOME,
    PLAYWRIGHT_BROWSERS_PATH: browsersPath
  };
  const install = [join2(packageDir, "cli.js"), "install", "--only-shell", "chromium"];
  await runNode(install, env, LIMITS.stepChromiumInstallMaxMs);
  const find = ["-e", FIND_SCRIPT, join2(packageDir, "lib", "coreBundle.js")];
  const executable = await runNode(find, env, FIND_TIMEOUT_MS);
  if (!isInside(browsersPath, executable)) {
    throw new Error("could not install Chromium: playwright-core named a path outside its directory");
  }
  await access(executable, constants.X_OK).catch(() => {
    throw new Error("could not install Chromium: the installed headless shell is not executable");
  });
  await checkDigest(dirname(executable), input.digest ?? pinnedDigest());
  return executable;
}
function pinnedDigest() {
  const platform = `${process.platform}-${process.arch}`;
  const digest = CHROMIUM_DIGESTS[platform];
  if (digest === undefined) {
    throw new Error(`could not install Chromium: Cyclops does not run on ${platform} runners`);
  }
  return digest;
}
async function checkDigest(dir, expected) {
  if (await directoryDigest(dir) !== expected) {
    throw new Error("could not install Chromium: the download is not the build this version of Cyclops expects");
  }
}
function isInside(dir, path) {
  const rest = relative2(dir, path);
  return isAbsolute(path) && rest !== "" && !rest.startsWith("..") && !isAbsolute(rest);
}
function playwrightCoreDir() {
  const require2 = createRequire(import.meta.url);
  return dirname(require2.resolve("playwright-core/package.json"));
}
async function runNode(args, env, timeout) {
  try {
    const { stdout } = await execNode(process.execPath, args, {
      env,
      timeout,
      maxBuffer: 16 * 1024 * 1024,
      windowsHide: true
    });
    return stdout;
  } catch (error) {
    throw new Error(`could not install Chromium (playwright-core: ${lastLine(error)})`, {
      cause: error
    });
  }
}
function lastLine(error) {
  const output = error instanceof Error && "stderr" in error ? String(error.stderr) : "";
  const line = output.trim().split(`
`).at(-1)?.trim();
  if (line !== undefined && line !== "") {
    return line.slice(0, 300);
  }
  return error instanceof Error ? error.message.split(`
`)[0]?.slice(0, 300) ?? "" : "failed";
}

// src/config/release.ts
var RELEASE = {
  apiUrl: "https://api.getcyclops.io",
  bucket: "getcyclops-prod-files"
};
function uploadPrefixes(apiUrl, { bucket } = RELEASE) {
  const api = `${apiUrl}/`;
  return bucket === null ? [api] : [api, `https://storage.googleapis.com/${bucket}/`];
}

// src/config/step-config.ts
var SECRET_PREFIX = "CYCLOPS_SECRET_";
var REDACT_PREFIX = "CYCLOPS_REDACT_";
var NAME = /^[A-Z][A-Z0-9_]{0,63}$/;
var DEFAULT_PASSWORD_SECRET = "TEST_USER_PASSWORD";
var input = (env, name) => {
  const value = env[`INPUT_${name.toUpperCase()}`]?.trim();
  return value === undefined || value === "" ? undefined : value;
};
function required2(env, key, errors) {
  const value = env[key];
  if (value === undefined || value === "") {
    errors.push(`${key}: required`);
    return "";
  }
  return value;
}
function prefixed(env, prefix) {
  const out = {};
  for (const [key, value] of Object.entries(env)) {
    if (key.startsWith(prefix) && value !== undefined && value !== "") {
      out[key.slice(prefix.length)] = value;
    }
  }
  return out;
}
function loadStepConfig(env) {
  const errors = [];
  const url = input(env, "url") ?? "";
  const loginSecrets = prefixed(env, SECRET_PREFIX);
  const { origin, hosts } = appTarget(url, input(env, "allowed-hosts"), errors);
  const environment = input(env, "environment") ?? "";
  if (environment === "") {
    errors.push("environment: required");
  }
  const loginUrl = resolveLoginUrl(input(env, "login-url"), origin, errors);
  const login = loginUrl === null ? null : loginCredentials(env, loginSecrets, errors);
  const config = {
    apiUrl: apiOrigin(input(env, "api-url") ?? RELEASE.apiUrl, errors),
    url,
    ownHost: hosts.own,
    environment,
    loginUrl,
    login,
    failOn: failOnInput(env, errors),
    allowedHosts: hosts.hosts,
    oidc: oidcRequest(env),
    secrets: secretSet(env, loginSecrets),
    browserEnv: { PATH: env.PATH ?? "/usr/bin:/bin", HOME: required2(env, "HOME", errors) },
    workDir: required2(env, "RUNNER_TEMP", errors),
    summaryPath: env.GITHUB_STEP_SUMMARY ?? null
  };
  if (errors.length > 0) {
    throw new Error(`invalid step configuration:
  ${errors.join(`
  `)}`);
  }
  return config;
}
function failOnInput(env, errors) {
  const raw = input(env, "fail-on") ?? RunFailOn.critical;
  const known = Object.values(RunFailOn).find((value) => value === raw);
  if (known === undefined) {
    errors.push("fail-on: must be critical, any or never");
  }
  return known ?? RunFailOn.critical;
}
function resolveLoginUrl(raw, origin, errors) {
  if (raw === undefined || origin === null) {
    return null;
  }
  const resolved = URL.parse(raw, origin);
  if (resolved?.origin !== origin) {
    errors.push("login-url: must be a path or a URL on the url’s origin");
    return null;
  }
  return resolved.href;
}
function loginInputs(env, errors) {
  const passwordName = input(env, "login-password-secret") ?? DEFAULT_PASSWORD_SECRET;
  const usernameName = input(env, "login-username-secret");
  const plainUsername = input(env, "login-username");
  if (!NAME.test(passwordName)) {
    errors.push("login-password-secret: must be a NAME such as TEST_USER_PASSWORD");
  }
  if (usernameName !== undefined && !NAME.test(usernameName)) {
    errors.push("login-username-secret: must be a NAME such as TEST_USER_EMAIL");
  }
  if (usernameName === undefined && plainUsername === undefined) {
    errors.push("login-username: set it, or login-username-secret to a CYCLOPS_SECRET_ name");
  }
  return { passwordName, usernameName, plainUsername };
}
function loginCredentials(env, secrets, errors) {
  const { passwordName, usernameName, plainUsername } = loginInputs(env, errors);
  const names = usernameName === undefined ? [passwordName] : [passwordName, usernameName];
  const missing = names.find((name) => !Object.hasOwn(secrets, name));
  if (missing !== undefined) {
    const secret = `${SECRET_PREFIX}${missing}`;
    return {
      secret,
      missing: `${secret} is not set in the step's env (a run from a fork or ` + "Dependabot gets no repository secrets)"
    };
  }
  const username = usernameName === undefined ? plainUsername : secrets[usernameName];
  const password = secrets[passwordName];
  return username === undefined || password === undefined ? null : { username, password };
}
function oidcRequest(env) {
  const requestUrl = env.ACTIONS_ID_TOKEN_REQUEST_URL ?? "";
  const requestToken = env.ACTIONS_ID_TOKEN_REQUEST_TOKEN ?? "";
  return requestUrl === "" || requestToken === "" ? null : { requestUrl, requestToken };
}
var NO_HOSTS = { own: "", hosts: [] };
function appTarget(url, rawHosts, errors) {
  if (hostKeyOf(url) === null) {
    errors.push("url: must be an http(s) URL");
    return { origin: null, hosts: NO_HOSTS };
  }
  return { origin: new URL(url).origin, hosts: hostsOrError(url, rawHosts, errors) };
}
function hostsOrError(url, raw, errors) {
  try {
    return parseWorkflowHosts(url, raw ?? "");
  } catch (error) {
    errors.push(error instanceof Error ? error.message : "allowed-hosts: invalid");
    return NO_HOSTS;
  }
}
function apiOrigin(raw, errors) {
  const parsed = URL.parse(raw);
  if (parsed === null || parsed.protocol !== "https:" && parsed.hostname !== "localhost") {
    errors.push("api-url: must be an https origin");
    return "";
  }
  return parsed.origin;
}
function secretSet(env, loginSecrets) {
  const set = { ...loginSecrets };
  for (const [name, value] of Object.entries(prefixed(env, REDACT_PREFIX))) {
    set[`REDACT_${name}`] = value;
  }
  for (const key of ["ACTIONS_ID_TOKEN_REQUEST_TOKEN", "ACTIONS_RUNTIME_TOKEN", "GITHUB_TOKEN"]) {
    const value = env[key];
    if (value !== undefined && value !== "") {
      set[key] = value;
    }
  }
  return set;
}
function scrubbedKeys(env) {
  return Object.keys(env).filter((key) => key.startsWith(SECRET_PREFIX) || key.startsWith(REDACT_PREFIX) || key.startsWith("ACTIONS_ID_TOKEN_REQUEST_") || key === "ACTIONS_RUNTIME_TOKEN");
}
function loadAndScrubProcessEnv() {
  const config = loadStepConfig(process.env);
  for (const key of scrubbedKeys(process.env)) {
    Reflect.deleteProperty(process.env, key);
  }
  return config;
}

// src/http.ts
var MAX_DETAIL_CHARS = 300;

class StepHttpError extends Error {
  status;
  problemType;
  constructor(endpoint, status, problemType, detail = null) {
    const reason = detail === null ? "" : `: ${detail}`;
    super(`${endpoint} failed with HTTP ${String(status)}${reason}`);
    this.status = status;
    this.problemType = problemType;
  }
}
function oneLine(detail) {
  return detail.replace(/[\p{Cc}\p{Cf}]+/gu, " ").trim().slice(0, MAX_DETAIL_CHARS);
}
function isTransient(error) {
  if (error instanceof StepHttpError) {
    return error.status >= 500 || error.status === 429;
  }
  return error instanceof TypeError || error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
}
var MAX_RESPONSE_BYTES = 4 * 1024 * 1024;
var MAX_PROBLEM_BYTES = 64 * 1024;
async function readCapped(response, maxBytes) {
  const body = response.body;
  if (body === null) {
    return "";
  }
  if (Number(response.headers.get("content-length")) > maxBytes) {
    await body.cancel();
    return null;
  }
  const reader = body.getReader();
  const decoder = new TextDecoder;
  let text = "";
  let size = 0;
  for (let chunk = await reader.read();!chunk.done; chunk = await reader.read()) {
    size += chunk.value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(chunk.value, { stream: true });
  }
  return text + decoder.decode();
}
async function problemOf(response) {
  const none = { type: null, detail: null };
  const text = await readCapped(response, MAX_PROBLEM_BYTES).catch(() => null);
  if (text === null) {
    return none;
  }
  try {
    const parsed = ProblemSchema.safeParse(JSON.parse(text));
    if (!parsed.success) {
      return none;
    }
    const detail = response.status < 500 ? oneLine(parsed.data.detail ?? "") : "";
    return { type: parsed.data.type, detail: detail === "" ? null : detail };
  } catch {
    return none;
  }
}
async function fetchJson(fetchFn, request, schema) {
  const response = await fetchFn(request.url, { ...request.init, redirect: "error" });
  if (!response.ok) {
    const problem = await problemOf(response);
    throw new StepHttpError(request.endpoint, response.status, problem.type, problem.detail);
  }
  const text = await readCapped(response, MAX_RESPONSE_BYTES);
  if (text === null) {
    throw new Error(`${request.endpoint}: response too large`);
  }
  const parsed = schema.safeParse(JSON.parse(text));
  if (!parsed.success) {
    throw new Error(`${request.endpoint}: unexpected response shape`);
  }
  return parsed.data;
}

// src/api.ts
var REQUEST_TIMEOUTS = { signInMs: 120000, resultMs: 30000 };

class CyclopsApi {
  apiUrl;
  fetchFn;
  timeouts;
  sessionToken = null;
  constructor(apiUrl, fetchFn, timeouts = REQUEST_TIMEOUTS) {
    this.apiUrl = apiUrl;
    this.fetchFn = fetchFn;
    this.timeouts = timeouts;
  }
  async signIn(oidcToken, body) {
    const session = await fetchJson(this.fetchFn, {
      endpoint: "sign-in",
      url: `${this.apiUrl}/v1/runner/sessions`,
      init: {
        method: "POST",
        headers: { authorization: `Bearer ${oidcToken}`, "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(this.timeouts.signInMs)
      }
    }, RunnerSignInResponseSchema);
    this.sessionToken = session.sessionToken;
    return session;
  }
  async poll(after, timeoutSeconds) {
    const response = await fetchJson(this.fetchFn, {
      endpoint: "poll",
      url: `${this.apiUrl}/v1/runner/commands?after=${String(after)}`,
      init: {
        headers: this.auth(),
        signal: AbortSignal.timeout((timeoutSeconds + 15) * 1000)
      }
    }, RunnerPollResponseSchema);
    return response.commands;
  }
  async postResult(result) {
    return fetchJson(this.fetchFn, {
      endpoint: "result",
      url: `${this.apiUrl}/v1/runner/results`,
      init: {
        method: "POST",
        headers: { ...this.auth(), "content-type": "application/json" },
        body: JSON.stringify(result),
        signal: AbortSignal.timeout(this.timeouts.resultMs)
      }
    }, RunnerResultAnswerSchema);
  }
  auth() {
    if (this.sessionToken === null) {
      throw new Error("not signed in");
    }
    return { authorization: `Bearer ${this.sessionToken}` };
  }
}

// src/job-log.ts
function escapeData(value) {
  return value.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll(`
`, "%0A");
}
function log(line) {
  process.stdout.write(`${line}
`);
}
function warn(message) {
  log(`::warning::${escapeData(message)}`);
}
function error2(message) {
  log(`::error::${escapeData(message)}`);
}
function mask(value) {
  if (value.length >= 4 && !/[\r\n]/.test(value)) {
    log(`::add-mask::${value}`);
  }
}

// src/oidc.ts
var OidcResponse = object({ value: string2().min(1).max(16384) });
var OIDC_TIMEOUT_MS = 15000;
async function mintOidcToken(fetchFn, oidc, audience, timeoutMs = OIDC_TIMEOUT_MS) {
  const url = new URL(oidc.requestUrl);
  url.searchParams.set("audience", audience);
  const body = await fetchJson(fetchFn, {
    endpoint: "GitHub OIDC token request",
    url: url.href,
    init: {
      headers: { authorization: `bearer ${oidc.requestToken}` },
      signal: AbortSignal.timeout(timeoutMs)
    }
  }, OidcResponse);
  return body.value;
}

// src/no-browser.ts
function noBrowser(why) {
  const refuse = () => Promise.reject(new Error(why));
  return {
    files: {},
    broken: () => null,
    redact: (text) => text,
    login: refuse,
    execute: refuse,
    runTest: refuse,
    runSuiteTest: refuse,
    finishRecording: refuse,
    close: () => Promise.resolve()
  };
}

// src/print-report.ts
import { appendFile } from "node:fs/promises";

// src/retry.ts
import { setTimeout as sleep } from "node:timers/promises";
var MAX_ATTEMPTS = 5;
var RETRY_DELAY_MS = 2000;
async function retried(deps, what, call) {
  const delayMs = deps.retryDelayMs ?? RETRY_DELAY_MS;
  for (let attempt = 1;; attempt += 1) {
    try {
      return await call();
    } catch (error) {
      deps.log(`${what} failed (${escapeData(failureMessage(error))}), attempt ${String(attempt)}`);
      if (attempt >= MAX_ATTEMPTS || !isTransient(error)) {
        throw error;
      }
      await sleep(delayMs * attempt);
    }
  }
}

class ApiUnreachable extends Error {
}
async function reached(deps, what, call) {
  try {
    return await retried(deps, what, call);
  } catch (error) {
    if (isTransient(error)) {
      throw new ApiUnreachable(`${what} failed ${String(MAX_ATTEMPTS)} times (${failureMessage(error)})`);
    }
    throw error;
  }
}
function failureMessage(error) {
  return error instanceof Error ? error.message.slice(0, LIMITS.stepLogMessageMaxChars) : "unknown error";
}

// src/print-report.ts
async function printReport({ level, text, url }, summaryPath) {
  const print = {
    error: error2,
    warning: warn,
    info: (line) => {
      log(escapeData(line));
    }
  }[level];
  print(url === null ? text : `${text} Details: ${url}`);
  if (summaryPath === null) {
    return;
  }
  const link = url === null ? "" : `
[Open the run in Cyclops](<${url}>)
`;
  await appendFile(summaryPath, `### Cyclops

${text}
${link}`).catch((caught) => {
    log(`Cyclops could not write the job summary (${escapeData(failureMessage(caught))})`);
  });
}

// ../../packages/browser/src/launch.ts
function chromiumLaunchOptions(input) {
  return {
    headless: true,
    env: { PATH: input.env.PATH, HOME: input.env.HOME },
    args: [
      `--proxy-server=http://127.0.0.1:${input.proxyPort}`,
      "--proxy-bypass-list=<-loopback>",
      "--force-webrtc-ip-handling-policy=disable_non_proxied_udp",
      "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"
    ],
    ...input.executablePath === undefined ? {} : { executablePath: input.executablePath }
  };
}
var VIEWPORT = { width: 1280, height: 720 };
var CONTEXT_OPTIONS = {
  serviceWorkers: "block",
  acceptDownloads: false,
  viewport: VIEWPORT
};
async function openContext(input) {
  const context = await input.browser.newContext({
    ...CONTEXT_OPTIONS,
    ...input.storageState === null ? {} : { storageState: input.storageState }
  });
  await input.guard(context);
  return context;
}
async function guardContext(context, allowed, onBlocked) {
  let first = null;
  context.on("page", (page) => {
    if (first === null) {
      first = page;
      return;
    }
    onBlocked({ host: hostKeyOf(page.url()) ?? "popup", via: "new_tab" });
    page.close().catch(() => {
      return;
    });
  });
  await context.route("**/*", async (route) => {
    const url = route.request().url();
    const key = hostKeyOf(url);
    if (key !== null && allowed.has(key)) {
      await route.continue();
      return;
    }
    onBlocked({ host: key ?? schemeOf(url), via: "route" });
    await route.abort("blockedbyclient");
  });
  await context.routeWebSocket(/.*/, async (ws) => {
    const key = hostKeyOf(ws.url().replace(/^ws(s?):/i, "http$1:"));
    if (key !== null && allowed.has(key)) {
      ws.connectToServer();
      return;
    }
    onBlocked({ host: key ?? schemeOf(ws.url()), via: "websocket" });
    await ws.close({ code: 1008, reason: "blocked by cyclops" });
  });
}
function schemeOf(url) {
  return /^[a-z][a-z0-9+.-]*:/i.exec(url)?.[0] ?? "invalid";
}
// ../../packages/browser/src/policy/internal-address.ts
import { isIPv4, isIPv6 } from "node:net";
var V4_RANGES = [
  [v4("0.0.0.0"), 8],
  [v4("10.0.0.0"), 8],
  [v4("100.64.0.0"), 10],
  [v4("127.0.0.0"), 8],
  [v4("169.254.0.0"), 16],
  [v4("172.16.0.0"), 12],
  [v4("192.168.0.0"), 16],
  [v4("168.63.129.16"), 32]
];
function isInternalAddress(ip) {
  const bare = ip.startsWith("[") && ip.endsWith("]") ? ip.slice(1, -1) : ip;
  if (isIPv4(bare)) {
    return v4Internal(v4(bare));
  }
  const bytes = isIPv6(bare) ? parseV6(bare.replace(/%.*$/, "")) : null;
  if (bytes === null) {
    return true;
  }
  const embedded = embeddedV4(bytes);
  if (embedded !== null) {
    return v4Internal(embedded);
  }
  return v6Internal(bytes);
}
function v4Internal(addr) {
  return V4_RANGES.some(([base, bits]) => {
    const mask = bits === 0 ? 0 : 4294967295 << 32 - bits >>> 0;
    return (addr & mask) >>> 0 === base;
  });
}
function v6Internal(b) {
  const first = b[0] ?? 0;
  const second = b[1] ?? 0;
  const zeroHead = b.subarray(0, 15).every((x) => x === 0);
  const loopbackOrUnspecified = zeroHead && (b[15] ?? 0) <= 1;
  const uniqueLocal = (first & 254) === 252;
  const linkLocal = first === 254 && (second & 192) === 128;
  return loopbackOrUnspecified || uniqueLocal || linkLocal;
}
function embeddedV4(b) {
  const tail = new DataView(b.buffer, b.byteOffset + 12, 4).getUint32(0, false);
  const head = b.subarray(0, 12);
  const zeros = (from, to) => b.subarray(from, to).every((x) => x === 0);
  const mapped = zeros(0, 10) && b[10] === 255 && b[11] === 255;
  const compatible = zeros(0, 12) && tail > 1;
  return mapped || compatible || isNat64(head) ? tail : null;
}
function isNat64(head) {
  const prefix = head[0] === 0 && head[1] === 100 && head[2] === 255 && head[3] === 155;
  const rest = head.subarray(4);
  return prefix && (rest.every((x) => x === 0) || rest[0] === 0 && rest[1] === 1);
}
function v4(dotted) {
  return dotted.split(".").reduce((acc, part) => (acc << 8 | Number(part)) >>> 0, 0);
}
function parseV6(text) {
  let body = text.toLowerCase();
  const tail = /(\d+\.\d+\.\d+\.\d+)$/.exec(body)?.[1];
  if (tail !== undefined) {
    const n = v4(tail);
    body = `${body.slice(0, -tail.length)}${(n >>> 16).toString(16)}:${(n & 65535).toString(16)}`;
  }
  const [left = "", right] = body.split("::");
  const leftGroups = left === "" ? [] : left.split(":");
  const rightGroups = right === undefined || right === "" ? [] : right.split(":");
  const fill = 8 - leftGroups.length - rightGroups.length;
  const groups = [
    ...leftGroups,
    ...Array(right === undefined ? 0 : fill).fill("0"),
    ...rightGroups
  ];
  if (groups.length !== 8) {
    return null;
  }
  const bytes = new Uint8Array(16);
  groups.forEach((group, i) => {
    const value = Number.parseInt(group, 16);
    bytes[i * 2] = value >> 8;
    bytes[i * 2 + 1] = value & 255;
  });
  return bytes;
}
// ../../packages/browser/src/policy/pin-hosts.ts
import { lookup as dnsLookup } from "node:dns/promises";
import { isIP } from "node:net";
class HostPinError extends Error {
  name = "HostPinError";
}
var defaultLookup = (host) => dnsLookup(host, { all: true, verbatim: true });
async function pinAllowedHosts(allowed, ownHost, lookup = defaultLookup) {
  if (!allowed.includes(ownHost)) {
    throw new HostPinError("the url’s own host must be allowed");
  }
  const pins = new Map;
  for (const key of allowed) {
    const { host, port } = splitHostKey(key);
    const bare = unbracket(host);
    const addresses = isIP(bare) === 0 ? await resolve(bare, lookup) : [bare];
    if (key !== ownHost && addresses.some(isInternalAddress)) {
      throw new HostPinError(`allowed host ${key} resolves to an internal address`);
    }
    pins.set(key, { key, host, port, addresses });
  }
  return pins;
}
async function resolve(host, lookup) {
  let found;
  try {
    found = await lookup(host);
  } catch {
    throw new HostPinError(`allowed host ${host} does not resolve`);
  }
  const addresses = [...new Set(found.map((entry) => entry.address))];
  if (addresses.length === 0 || addresses.some((address) => isIP(address) === 0)) {
    throw new HostPinError(`allowed host ${host} does not resolve`);
  }
  return addresses;
}
function splitHostKey(key) {
  const match = /^(\[[0-9a-f:.]+\]|[a-z0-9.-]+):([0-9]{1,5})$/.exec(key);
  const port = Number(match?.[2]);
  if (match?.[1] === undefined || !(port >= 1 && port <= 65535)) {
    throw new HostPinError(`"${key}" is not a host:port key`);
  }
  return { host: match[1], port };
}
function unbracket(host) {
  return host.startsWith("[") && host.endsWith("]") ? host.slice(1, -1) : host;
}
// ../../packages/browser/src/proxy/egress-proxy.ts
import {
  createServer,
  request
} from "node:http";

// ../../packages/browser/src/proxy/upstream.ts
import { connect } from "node:net";
async function connectPinned(pin, timeoutMs) {
  for (const address of pin.addresses) {
    try {
      return await connectOnce(address, pin.port, timeoutMs);
    } catch {}
  }
  throw new Error(`no pinned address of ${pin.key} accepted a connection`);
}
function connectOnce(host, port, timeoutMs) {
  return new Promise((resolve, reject) => {
    const socket = connect({ host, port });
    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error("connect timeout"));
    }, timeoutMs);
    socket.once("connect", () => {
      clearTimeout(timer);
      socket.removeAllListeners("error");
      resolve(socket);
    });
    socket.once("error", (error) => {
      clearTimeout(timer);
      socket.destroy();
      reject(error);
    });
  });
}
function connectTargetKey(authority) {
  const match = /^(\[[0-9A-Fa-f:.]+\]|[A-Za-z0-9.-]+):([0-9]{1,5})$/.exec(authority ?? "");
  if (match?.[1] === undefined || match[2] === undefined) {
    return null;
  }
  const port = Number(match[2]);
  return port >= 1 && port <= 65535 ? `${match[1].toLowerCase()}:${port}` : null;
}
function absoluteHttpTarget(raw) {
  if (raw === undefined || !/^http:\/\//i.test(raw)) {
    return null;
  }
  const key = hostKeyOf(raw);
  return key === null ? null : { url: new URL(raw), key };
}
var HOP_BY_HOP = new Set([
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "proxy-connection",
  "te",
  "trailer",
  "upgrade",
  "host"
]);
function forwardHeaders(raw, host, upgrade = false) {
  const pairs = [];
  for (let i = 0;i + 1 < raw.length; i += 2) {
    pairs.push([raw[i] ?? "", raw[i + 1] ?? ""]);
  }
  const named = new Set(pairs.filter(([name]) => name.toLowerCase() === "connection").flatMap(([, value]) => value.split(",").map((token) => token.trim().toLowerCase())));
  const kept = pairs.filter(([name]) => {
    const lower = name.toLowerCase();
    const keepForUpgrade = upgrade && (lower === "connection" || lower === "upgrade");
    return keepForUpgrade || !(HOP_BY_HOP.has(lower) || named.has(lower));
  });
  return host === null ? kept : [["Host", host], ...kept];
}

// ../../packages/browser/src/proxy/egress-proxy.ts
var BLOCKED_BODY = "blocked by cyclops";
var MAX_HEADER_BYTES = 16 * 1024;
async function startEgressProxy(options) {
  const sockets = new Set;
  const track = (socket) => {
    sockets.add(socket);
    socket.once("close", () => sockets.delete(socket));
  };
  const server = createServer({ maxHeaderSize: MAX_HEADER_BYTES, headersTimeout: 15000 });
  server.requestTimeout = 0;
  server.maxConnections = 512;
  server.on("connection", track);
  const proxy = new ProxyCore(options, track, () => server.address().port);
  server.on("request", (req, res) => {
    proxy.plain(req, res);
  });
  server.on("connect", (req, client, head) => {
    proxy.tunnel(req, client, head);
  });
  server.on("upgrade", (req, client, head) => {
    proxy.upgrade(req, client, head);
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  return {
    port: server.address().port,
    close: () => new Promise((resolve) => {
      server.close(() => {
        resolve();
      });
      for (const socket of sockets) {
        socket.destroy();
      }
    })
  };
}

class ProxyCore {
  options;
  track;
  ownPort;
  timeoutMs;
  constructor(options, track, ownPort) {
    this.options = options;
    this.track = track;
    this.ownPort = ownPort;
    this.timeoutMs = options.connectTimeoutMs ?? 1e4;
  }
  admit(key, via) {
    const pin = key === null ? undefined : this.options.pins.get(key);
    const self = pin?.port === this.ownPort() && pin.addresses.some(isInternalAddress);
    if (pin === undefined || self) {
      this.options.onBlocked({ host: key ?? "invalid", via });
      return null;
    }
    return pin;
  }
  plain(req, res) {
    const target = absoluteHttpTarget(req.url);
    if (target === null) {
      res.writeHead(400, { "content-type": "text/plain", connection: "close" });
      res.end("absolute-form http request required");
      return;
    }
    const pin = this.admit(target.key, "route");
    if (pin === null) {
      res.writeHead(403, { "content-type": "text/plain", connection: "close" });
      res.end(BLOCKED_BODY);
      return;
    }
    connectPinned(pin, this.timeoutMs).then((socket) => {
      this.track(socket);
      forward(req, res, target.url, socket);
    }, () => {
      res.writeHead(502, { "content-type": "text/plain" });
      res.end("upstream unreachable");
    });
  }
  tunnel(req, client, head) {
    const pin = this.admit(connectTargetKey(req.url), "route");
    this.splice(pin, client, (upstream) => {
      client.write(`HTTP/1.1 200 Connection Established\r
\r
`);
      upstream.write(head);
    });
  }
  upgrade(req, client, head) {
    const target = absoluteHttpTarget(req.url);
    const pin = this.admit(target?.key ?? null, "websocket");
    this.splice(target === null ? null : pin, client, (upstream) => {
      const url = target?.url;
      const lines = forwardHeaders(req.rawHeaders, url?.host ?? null, true).map(([name, value]) => `${name}: ${value}\r
`);
      upstream.write(`${req.method ?? "GET"} ${url?.pathname ?? "/"}${url?.search ?? ""} HTTP/1.1\r
`);
      upstream.write(`${lines.join("")}\r
`);
      upstream.write(head);
    });
  }
  splice(pin, client, start) {
    client.on("error", () => client.destroy());
    if (pin === null) {
      client.end(`HTTP/1.1 403 Forbidden\r
Content-Type: text/plain\r
Content-Length: ${BLOCKED_BODY.length}\r
Connection: close\r
\r
${BLOCKED_BODY}`);
      return;
    }
    connectPinned(pin, this.timeoutMs).then((upstream) => {
      this.track(upstream);
      upstream.on("error", () => client.destroy());
      upstream.on("close", () => client.destroy());
      client.on("close", () => upstream.destroy());
      start(upstream);
      upstream.pipe(client);
      client.pipe(upstream);
    }, () => client.end(`HTTP/1.1 502 Bad Gateway\r
Connection: close\r
\r
`));
  }
}
function forward(req, res, url, socket) {
  const headers = {};
  for (const [name, value] of forwardHeaders(req.rawHeaders, url.host)) {
    const prior = headers[name];
    headers[name] = prior === undefined ? value : [...[prior].flat().map(String), value];
  }
  const upstream = request({
    method: req.method ?? "GET",
    path: `${url.pathname}${url.search}`,
    headers,
    setHost: false,
    createConnection: () => socket
  });
  upstream.on("response", (reply) => {
    const out = forwardHeaders(reply.rawHeaders, null).flat();
    res.writeHead(reply.statusCode ?? 502, reply.statusMessage, out);
    reply.pipe(res);
    reply.on("error", () => res.destroy());
  });
  upstream.on("error", () => {
    if (res.headersSent) {
      res.destroy();
    } else {
      res.writeHead(502, { "content-type": "text/plain" });
      res.end("upstream error");
    }
  });
  res.on("close", () => upstream.destroy());
  req.pipe(upstream);
}
// ../../packages/browser/src/needle-filter.ts
var WINDOW = 8;
var FEW = 64;
var BASE2 = 131;
var TOP = BASE2 ** (WINDOW - 1) | 0;

class NeedleIndex {
  byWindow = new Map;
  short = [];
  first = [];
  add(needle) {
    if (this.first.length < FEW) {
      this.first.push(needle);
    }
    if (needle.length < WINDOW) {
      this.short.push(needle);
      return;
    }
    let filed = [];
    let least = Infinity;
    eachWindow(needle, (hash) => {
      const list = this.byWindow.get(hash) ?? [];
      if (list.length < least) {
        least = list.length;
        filed = list;
        if (least === 0) {
          this.byWindow.set(hash, list);
        }
      }
      return least === 0;
    });
    filed.push(needle);
  }
  candidates(text) {
    if (this.first.length < FEW) {
      return this.first;
    }
    const found = new Set(this.short);
    eachWindow(text, (hash) => {
      for (const needle of this.byWindow.get(hash) ?? []) {
        found.add(needle);
      }
      return false;
    });
    return [...found];
  }
}
function windowHash(text, from) {
  let hash = 0;
  for (let at = from;at < from + WINDOW; at += 1) {
    hash = Math.imul(hash, BASE2) + text.charCodeAt(at) | 0;
  }
  return hash;
}
function eachWindow(text, visit) {
  if (text.length < WINDOW) {
    return;
  }
  let hash = windowHash(text, 0);
  if (visit(hash)) {
    return;
  }
  for (let at = WINDOW;at < text.length; at += 1) {
    const out = Math.imul(text.charCodeAt(at - WINDOW), TOP);
    hash = Math.imul(hash - out | 0, BASE2) + text.charCodeAt(at) | 0;
    if (visit(hash)) {
      return;
    }
  }
}

// ../../packages/browser/src/needle-set.ts
var withoutSpace = (text) => text.replace(/\s+/g, "");

class NeedleSet {
  names = new Map;
  built = new Map;
  index = new NeedleIndex;
  loose = new Map;
  looseIndex = new NeedleIndex;
  secretNames = new Set;
  values = new Set;
  longest = 0;
  chars = 0;
  add(secrets) {
    const entries = Object.entries(secrets);
    for (const [name] of entries) {
      assertSecretName(name);
    }
    if (entries.some(([name]) => this.secretNames.has(name))) {
      throw new Error("a secret name is already in the set");
    }
    for (const [name, value] of entries) {
      this.secretNames.add(name);
      this.values.add(value);
      for (const text of secretNeedles(value)) {
        this.addNeedle(text, name);
      }
    }
  }
  get size() {
    return this.secretNames.size;
  }
  holds(value) {
    return this.values.has(value);
  }
  named(name) {
    return this.secretNames.has(name);
  }
  inText(text) {
    return [...this.index.candidates(text)].sort(needleOrder).map((needle) => this.needle(needle));
  }
  looseIn(joined) {
    return this.looseIndex.candidates(joined).map((text) => ({ text, from: held(this.loose, text) })).sort((a, b) => needleOrder(a.from, b.from)).map(({ text, from }) => ({ text, placeholder: this.needle(from).placeholder }));
  }
  needle(text) {
    let needle = this.built.get(text);
    if (needle === undefined) {
      const name = held(this.names, text);
      needle = { text, placeholder: secretPlaceholder(name), pattern: needlePattern(text) };
      this.built.set(text, needle);
    }
    return needle;
  }
  addNeedle(text, name) {
    const named = this.names.get(text);
    if (named !== undefined) {
      if (name.localeCompare(named) < 0) {
        this.names.set(text, name);
        this.built.delete(text);
      }
      return;
    }
    this.names.set(text, name);
    this.index.add(text);
    this.chars += text.length;
    this.longest = Math.max(this.longest, text.length);
    const bare = withoutSpace(text);
    if (bare.length < BOUNDED_NEEDLE_CHARS) {
      return;
    }
    const from = this.loose.get(bare);
    if (from === undefined) {
      this.loose.set(bare, text);
      this.looseIndex.add(bare);
      this.chars += bare.length;
    } else if (needleOrder(text, from) < 0) {
      this.loose.set(bare, text);
    }
  }
}
function held(map, text) {
  const value = map.get(text);
  if (value === undefined) {
    throw new Error("the index gave a needle the set does not hold");
  }
  return value;
}

// ../../packages/browser/src/redaction.ts
var RAW_CAP = 1e6;
function createRunnerRedactor(secrets) {
  const set = new NeedleSet;
  set.add(secrets);
  return redactorOver(set);
}
function redactorOver(set) {
  const redact = (text) => redactExact(text, set.inText(text), placeholderPatternIn(text, (name) => set.named(name)));
  return {
    redact,
    redactCut: (text, max) => {
      if (text.length <= RAW_CAP) {
        return redact(text).slice(0, max);
      }
      const redacted = redact(text.slice(0, RAW_CAP));
      return redacted.slice(0, Math.min(max, Math.max(0, redacted.length - set.longest)));
    },
    matchesSecret: (text) => redact(text) !== text,
    looseMatches: (text) => {
      const joined = withoutSpace(text);
      return set.looseIn(joined).flatMap((needle) => occurrences(joined, needle));
    },
    holds: (value) => set.holds(value)
  };
}
function redactorOf(values) {
  return createRunnerRedactor(Object.fromEntries(values.map((value, at) => [`VALUE_${String(at)}`, value])));
}
function occurrences(text, needle) {
  const out = [];
  for (let at = text.indexOf(needle.text);at !== -1; at = text.indexOf(needle.text, at + 1)) {
    out.push({ start: at, end: at + needle.text.length, placeholder: needle.placeholder });
  }
  return out;
}
// ../../packages/browser/src/session/runner-browser.ts
import { rm as rm5 } from "node:fs/promises";
import { join as join4 } from "node:path";

// ../../packages/browser/src/session/command-error.ts
import { errors as errors3 } from "playwright-core";

class CommandError extends Error {
  code;
  name = "CommandError";
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
var MESSAGE_CHARS = 2000;
function toFailure(error, redactor) {
  if (error instanceof CommandError) {
    return { code: error.code, message: redactor.redactCut(error.message, MESSAGE_CHARS) };
  }
  const text = error instanceof Error ? error.message : String(error);
  const firstLine = text.split(`
`)[0] ?? "";
  const code = error instanceof errors3.TimeoutError ? "timeout" : "browser_error";
  return { code, message: redactor.redactCut(firstLine, MESSAGE_CHARS) };
}

// ../../packages/browser/src/session/with-timeout.ts
class TimedOutError extends Error {
  name = "TimedOutError";
}
function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(new TimedOutError("timed out"));
    }, ms);
  });
  return Promise.race([promise, timeout]).finally(() => {
    clearTimeout(timer);
  });
}

// ../../packages/browser/src/session/dom-snapshot.ts
var CAPTURE_TIMEOUT_MS = 1e4;
var STYLES = {
  "padding-left": "0px",
  "padding-top": "0px",
  transform: "none",
  rotate: "none",
  scale: "none",
  zoom: "1",
  filter: "none",
  "backdrop-filter": "none",
  "-webkit-box-reflect": "none",
  "text-shadow": "none",
  "-webkit-text-stroke-width": "0px",
  "offset-path": "none",
  "writing-mode": "horizontal-tb",
  stroke: "none"
};
var STYLE_NAMES = Object.keys(STYLES);
var snapshotOf = (cdp) => cdp.send("DOMSnapshot.captureSnapshot", { computedStyles: STYLE_NAMES, includeDOMRects: true });
function styleOf(layout, name) {
  return layout.styles[STYLE_NAMES.indexOf(name)] ?? STYLES[name];
}

class Malformed extends Error {
}
function need(value) {
  if (value === undefined) {
    throw new Malformed("malformed DOM snapshot");
  }
  return value;
}
async function captureDocuments(cdp, animated = new Set) {
  const snapshot = await withTimeout(snapshotOf(cdp), CAPTURE_TIMEOUT_MS).catch(() => null);
  if (snapshot === null) {
    return null;
  }
  try {
    return snapshot.documents.map((doc) => parseDocument(doc, snapshot.strings, animated));
  } catch (error) {
    if (error instanceof Malformed) {
      return null;
    }
    throw error;
  }
}
function parseDocument(doc, strings, animated) {
  const text = (index) => index < 0 ? "" : need(strings[index]);
  const layoutOf = new Map(doc.layout.nodeIndex.map((node, layout) => [node, layout]));
  return {
    frameId: text(doc.frameId),
    scrollX: doc.scrollOffsetX ?? 0,
    scrollY: doc.scrollOffsetY ?? 0,
    nodes: parseNodes(doc.nodes, text, layoutOf, animated),
    layouts: parseLayouts(doc.layout, text),
    textBoxes: parseTextBoxes(doc.textBoxes)
  };
}
function parseNodes(nodes, text, layoutOf, animated) {
  const parents = need(nodes.parentIndex);
  const backendIds = need(nodes.backendNodeId);
  const fields = new Map([...rare(nodes.textValue), ...rare(nodes.inputValue)]);
  const documents = rare(nodes.contentDocumentIndex);
  return parents.map((parent, i) => {
    const field = fields.get(i);
    return {
      parent,
      isText: need(nodes.nodeType?.[i]) === TEXT_NODE,
      name: text(need(nodes.nodeName?.[i])).toUpperCase(),
      value: text(need(nodes.nodeValue?.[i])),
      attributes: attributesOf(need(nodes.attributes?.[i]), text),
      field: field === undefined ? undefined : text(field),
      contentDocument: documents.get(i),
      animated: animated.has(need(backendIds[i])),
      layout: layoutOf.get(i)
    };
  });
}
var TEXT_NODE = 3;
function attributesOf(pairs, text) {
  const out = new Map;
  for (let i = 0;i + 1 < pairs.length; i += 2) {
    out.set(text(need(pairs[i])).toLowerCase(), text(need(pairs[i + 1])));
  }
  return out;
}
function rare(data) {
  if (data === undefined) {
    return new Map;
  }
  return new Map(data.index.map((node, i) => [node, need(data.value[i])]));
}
function parseLayouts(layout, text) {
  const clients = need(layout.clientRects);
  return layout.nodeIndex.map((node, i) => {
    const client = need(clients[i]);
    const styles = need(layout.styles[i]);
    if (styles.length !== 0 && styles.length !== STYLE_NAMES.length) {
      throw new Malformed("a layout node without every style asked for");
    }
    return {
      node,
      bounds: box(need(layout.bounds[i])),
      client: client.length === 0 ? undefined : box(client),
      text: text(need(layout.text[i])),
      styles: styles.map(text)
    };
  });
}
function parseTextBoxes(boxes) {
  const out = new Map;
  boxes.layoutIndex.forEach((layout, i) => {
    const list = out.get(layout) ?? [];
    list.push(box(need(boxes.bounds[i])));
    out.set(layout, list);
  });
  return out;
}
function box(rect) {
  const [x, y, width, height] = rect;
  return { x: need(x), y: need(y), width: need(width), height: need(height) };
}

// ../../packages/browser/src/session/frames.ts
var frameTreeOf = async (cdp) => (await cdp.send("Page.getFrameTree")).frameTree;
function framesOf(tree) {
  return [tree.frame, ...(tree.childFrames ?? []).flatMap(framesOf)];
}
async function worldIn(cdp, frameId, world) {
  const created = await cdp.send("Page.createIsolatedWorld", { frameId, worldName: world });
  return created.executionContextId;
}
async function evaluateIn(cdp, contextId, expression, sync = false) {
  const { result, exceptionDetails } = await cdp.send("Runtime.evaluate", {
    expression,
    contextId,
    returnByValue: true,
    awaitPromise: !sync
  });
  if (exceptionDetails !== undefined) {
    throw new Error("the read threw");
  }
  return result.value;
}

// ../../packages/browser/src/session/stored-place.ts
var COOKIE_JAR = JSON.stringify(["cookies"]);
function areaScope(area, origin) {
  return JSON.stringify([area, origin]);
}
function documentCookieScope(origin) {
  return JSON.stringify(["document.cookie", origin]);
}
function itemPlace(area, origin, name) {
  return { scope: areaScope(area, origin), key: name };
}
function jarCookiePlace(cookie) {
  return { scope: COOKIE_JAR, key: JSON.stringify([cookie.domain, cookie.path, cookie.name]) };
}
function documentCookiePlace(origin, name) {
  return { scope: documentCookieScope(origin), key: name };
}
function joinedCookiePlace(chunk, name) {
  return { scope: chunk.scope, key: JSON.stringify(["joined", chunk.key, name]) };
}

// ../../packages/browser/src/session/token-rules.ts
function credentialNamer(words) {
  const credential = new Set(words);
  const known = new Map;
  const isWord = (word) => credential.has(word) || word.endsWith("s") && credential.has(word.slice(0, -1));
  const check = (name) => {
    const parts = name.replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((part) => part !== "");
    return parts.some((part, at) => isWord(part) || isWord(part + (parts[at + 1] ?? "")));
  };
  return (name) => {
    const head = name.slice(0, 256);
    let named = known.get(head);
    if (named === undefined) {
      named = check(head);
      if (known.size >= 1e4) {
        known.clear();
      }
      known.set(head, named);
    }
    return named;
  };
}
function tokenCollector() {
  const kept = new Set;
  return {
    add: (words) => {
      let chars = 0;
      for (const word of words) {
        if (!kept.has(word)) {
          kept.add(word);
          chars += word.length;
        }
      }
      return chars;
    },
    values: () => [...kept]
  };
}
function textRules(rules) {
  const shape = new RegExp(rules.shape);
  const credentialShape = new RegExp(rules.credentialShape);
  const profileShape = new RegExp(rules.profileShape);
  const uuid = new RegExp(rules.uuid, "i");
  const timestamp = new RegExp(rules.timestamp, "i");
  const shaped = (word, held) => {
    if (held === "own") {
      return credentialShape.test(word);
    }
    if (held === "near") {
      return shape.test(word) || credentialShape.test(word) && !profileShape.test(word);
    }
    return shape.test(word) && (held === "far" || !uuid.test(word));
  };
  const taken = (word, held) => word.length <= rules.longest && !timestamp.test(word) && shaped(word, held);
  return {
    tokens: (text, held) => text.split(/\s+/).filter((word) => taken(word, held)),
    json: (text) => {
      if (!/^\s*[[{"]/.test(text)) {
        return;
      }
      try {
        return JSON.parse(text);
      } catch {
        return;
      }
    }
  };
}
function valueChildren(value) {
  const opaque = ArrayBuffer.isView(value) || value instanceof ArrayBuffer || value instanceof Date || value instanceof RegExp || typeof Blob === "function" && value instanceof Blob;
  if (opaque) {
    return [];
  }
  if (value instanceof Map) {
    return [...value].map(([k, v]) => [
      v,
      typeof k === "string" ? k : null
    ]);
  }
  if (value instanceof Set || Array.isArray(value)) {
    return [...value].map((v) => [v, null]);
  }
  return Object.entries(value).map(([name, v]) => [v, name]);
}
function tokenWalker(rules, named, children, text) {
  const ORDER = ["none", "far", "near", "own"];
  const heldOf = (place) => named(place.name) ? "own" : place.hold;
  const above = (held, before) => before === undefined || ORDER.indexOf(held) > ORDER.indexOf(before);
  const read = (place, into, check) => {
    const value = String(place.value);
    const inner = text.json(value);
    if (inner !== undefined) {
      return [{ ...place, value: inner, depth: place.depth + 1 }];
    }
    const words = text.tokens(value, heldOf(place));
    if (words.length > 0) {
      check(into.add(words));
    }
    return [];
  };
  const below = (place, seen, check) => {
    check(0);
    const { value, depth } = place;
    const held = heldOf(place);
    if (typeof value !== "object" || value === null || !above(held, seen.get(value))) {
      return [];
    }
    seen.set(value, held);
    const hold = held === "own" ? "near" : held === "none" ? "none" : "far";
    return children(value).map(([child, name]) => name === null ? { ...place, value: child, depth: depth + 1 } : { value: child, name, hold, depth: depth + 1 });
  };
  return (root, key, into, check) => {
    const stack = [{ value: root, name: key, hold: "none", depth: 0 }];
    const seen = new Map;
    let json = false;
    for (let next = stack.pop();next !== undefined; next = stack.pop()) {
      const string = typeof next.value === "string";
      const more = string ? read(next, into, check) : below(next, seen, check);
      json ||= string && next.depth === 0 && more.length > 0;
      if (more.length > 0 && next.depth >= rules.depth) {
        throw Object.assign(new Error("a stored value is nested too deep to read"), {
          reason: "depth"
        });
      }
      for (const place of more.reverse()) {
        stack.push(place);
      }
    }
    return json;
  };
}
function rulesPrelude(rules) {
  return [
    `const named = (${credentialNamer.toString()})(${rules}.credentialWords);`,
    `const into = (${tokenCollector.toString()})();`,
    `const text = (${textRules.toString()})(${rules});`,
    `const walk = (${tokenWalker.toString()})(${rules}, named, ${valueChildren.toString()}, text);`
  ].join(`
`);
}

// ../../packages/browser/src/session/stored-tokens.ts
var TOKEN_SHAPE = /^(?=.*[A-Za-z])(?=.*\d)\S{16,}$/;
var CREDENTIAL_SHAPE = /^(?:\S{16,}|(?=.*[A-Za-z])(?=.*\d)\S{8,15})$/;
var MIME_TOP_LEVEL = [
  "application",
  "audio",
  "font",
  "image",
  "message",
  "model",
  "multipart",
  "text",
  "video"
];
function joinedWords(letters, vowels) {
  const word = `(?=[${letters}]{0,11}[${vowels}])[${letters}]{2,12}`;
  return [
    `${word}(?:[-_:]${word}){1,2}`,
    `${word}/${word}`,
    `${word}(?:[-_]${word}){0,2}[-_](?:\\d|(?:19|20)\\d\\d)`
  ].join("|");
}
var PROFILE_SHAPE = new RegExp(`^(?:${[
  String.raw`[^@\s:/]+@[^@\s]*\.[^@\s.]+`,
  String.raw`[A-Za-z][A-Za-z\d+.-]*://\S*`,
  String.raw`/[a-z\d._~%/-]*(?:[?#][a-z\d=&_.%-]*)?`,
  joinedWords("a-z", "aeiouy"),
  joinedWords("A-Z", "AEIOUY"),
  String.raw`[A-Z][a-z]+(?:/(?:[A-Z][a-z]+(?:_[A-Z][a-z]+)*|[A-Z]{2,5}))+`,
  String.raw`\d{1,4}\.\d{1,4}(?:\.\d{1,6})?(?:-[a-z]+(?:\.(?:[a-z]+|\d+))*)?`,
  String.raw`(?:${MIME_TOP_LEVEL.join("|")})/[a-z][a-z\d.+-]*`
].join("|")})$`);
var TOKEN_RULES = {
  credentialWords: [
    "access",
    "apikey",
    "auth",
    "authorization",
    "bearer",
    "cred",
    "credential",
    "jwt",
    "passwd",
    "password",
    "privatekey",
    "refresh",
    "secret",
    "session",
    "sid",
    "token"
  ],
  shape: TOKEN_SHAPE.source,
  credentialShape: CREDENTIAL_SHAPE.source,
  profileShape: PROFILE_SHAPE.source,
  uuid: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
  timestamp: "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}(?::\\d{2}(?:[.,]\\d{1,9})?)?(?:Z|[+-]\\d{2}(?::?\\d{2})?)?$",
  longest: LIMITS.secretValueMaxChars,
  depth: 1000
};
var TEXT = textRules(TOKEN_RULES);
function holdsJson(text) {
  return TEXT.json(text) !== undefined;
}
var ignore = () => {
  return;
};
function isNestedTooDeep(error) {
  for (let at = error;at instanceof Error; at = at.cause) {
    if (at.reason === "depth") {
      return true;
    }
  }
  return false;
}
function walker() {
  return tokenWalker(TOKEN_RULES, credentialNamer(TOKEN_RULES.credentialWords), valueChildren, TEXT);
}
function indexedDbTokens(databases) {
  const walk = walker();
  const into = tokenCollector();
  for (const store of asArray(databases).flatMap((db) => asArray(field(db, "stores")))) {
    for (const record of asArray(field(store, "records"))) {
      const value = recordValue(record);
      walk(value, recordKey(record, field(store, "keyPath"), value), into, ignore);
    }
  }
  return into.values();
}
function storedTokens(name, text) {
  const into = tokenCollector();
  const json = walker()(text, name, into, ignore);
  return { words: into.values(), json };
}
function recordValue(record) {
  const encoded = field(record, "valueEncoded");
  return encoded === undefined ? field(record, "value") : decoded(encoded, new Map);
}
function recordKey(record, keyPath, value) {
  let key = field(record, "key");
  if (key === undefined && typeof keyPath === "string") {
    key = keyPath.split(".").reduce((at, name) => field(at, name), value);
  }
  return typeof key === "string" ? key : "";
}
function decoded(encoded, refs) {
  if (typeof encoded !== "object" || encoded === null) {
    return encoded;
  }
  const value = encoded;
  if (value.ref !== undefined) {
    return refs.get(value.ref) ?? null;
  }
  for (const [tag, decode] of Object.entries(DECODERS)) {
    const items = value[tag];
    if (Array.isArray(items)) {
      return decode(items, value.id, refs);
    }
  }
  return null;
}
var DECODERS = {
  a: (items, id, refs) => {
    const out = [];
    refs.set(id, out);
    for (const item of items) {
      out.push(decoded(item, refs));
    }
    return out;
  },
  s: (items, id, refs) => {
    const out = new Set;
    refs.set(id, out);
    for (const item of items) {
      out.add(decoded(item, refs));
    }
    return out;
  },
  m: (pairs, id, refs) => {
    const out = new Map;
    refs.set(id, out);
    for (const pair of pairs) {
      out.set(decoded(field(pair, "k"), refs), decoded(field(pair, "v"), refs));
    }
    return out;
  },
  o: (pairs, id, refs) => {
    const out = Object.create(null);
    refs.set(id, out);
    for (const pair of pairs) {
      const key = field(pair, "k");
      if (typeof key === "string") {
        out[key] = decoded(field(pair, "v"), refs);
      }
    }
    return out;
  }
};
var asArray = (value) => Array.isArray(value) ? value : [];
var field = (value, key) => typeof value === "object" && value !== null ? value[key] : undefined;

// ../../packages/browser/src/session/value-forms.ts
var BASE64_JSON = "base64-";
var DELIMITERS = /[|&=:;,.]/g;
var BASE64 = /^[A-Za-z\d+/_-]{4,}={0,2}$/;
function valueForms(value) {
  const decoded = urlDecoded(value);
  const forms = new Set([value, decoded]);
  if ([...forms].some(holdsJson)) {
    return [...forms];
  }
  forms.add(decoded.replace(DELIMITERS, " "));
  for (const json of base64Json(decoded)) {
    forms.add(json);
  }
  return [...forms];
}
function urlDecoded(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
function base64Json(text) {
  const parts = text.startsWith(BASE64_JSON) ? [text.slice(BASE64_JSON.length)] : [text, ...text.includes(".") ? text.split(".") : []];
  return parts.filter((part) => BASE64.test(part)).map((part) => Buffer.from(part, "base64").toString("utf8")).filter(holdsJson);
}

// ../../packages/browser/src/session/session-secrets.ts
function indexedDbOf(origin) {
  return origin.indexedDB;
}
var MIN_SESSION_VALUE = 8;
function secretCandidates(values) {
  const fits = (value) => value.length >= MIN_SESSION_VALUE && value.length <= LIMITS.secretValueMaxChars;
  return [...new Set(values.filter(fits))];
}
var NO_VALUES = { values: [], tokens: new Set, stored: new Map };
function jarCookie(cookie) {
  const { name, value, domain, path } = cookie;
  return { name, value, domain, path, place: jarCookiePlace(cookie) };
}
function documentCookies(header, origin) {
  return header.split(";").flatMap((pair) => {
    const cookie = pair.trim();
    const at = cookie.indexOf("=");
    if (cookie === "") {
      return [];
    }
    const [name, value] = at === -1 ? ["", cookie] : [cookie.slice(0, at), cookie.slice(at + 1)];
    return [{ name, value, place: documentCookiePlace(origin, name) }];
  });
}
function sessionValues(storage) {
  const stored = [...storage.cookies, ...joinedChunks(storage.cookies), ...storage.items];
  const tokens = [...storage.tokens];
  const covered = [COOKIE_JAR, ...storage.covered];
  const scopes = new Map(covered.map((scope) => [scope, new Map]));
  for (const { place, name, value } of stored) {
    const words = valueForms(value).flatMap((form) => storedTokens(name, form).words);
    tokens.push(...words);
    placed(scopes, place, words);
  }
  const found = [...scopes.values()].flatMap((places) => [...places.values()].flat());
  return {
    values: secretCandidates([...found, ...tokens]),
    tokens: new Set(tokens),
    stored: new Map([...scopes].map(([scope, places]) => [
      scope,
      new Map([...places].map(([key, own]) => [key, secretCandidates(own)]))
    ]))
  };
}
function placed(scopes, place, values) {
  const places = scopes.get(place.scope);
  if (places === undefined) {
    throw new Error("a storage read found a value in a scope it did not cover");
  }
  places.set(place.key, [...places.get(place.key) ?? [], ...values]);
}
function storageValues(state) {
  const origins = state.origins.map(originStorage);
  return sessionValues({
    cookies: state.cookies.map(jarCookie),
    items: origins.flatMap((origin) => origin.items),
    tokens: origins.flatMap((origin) => origin.tokens),
    covered: origins.flatMap((origin) => origin.covered)
  });
}
function originStorage(origin) {
  return {
    origin: origin.origin,
    items: origin.localStorage.map(({ name, value }) => ({
      name,
      value,
      place: itemPlace("localStorage", origin.origin, name)
    })),
    cookies: [],
    tokens: indexedDbTokens(indexedDbOf(origin)),
    covered: [areaScope("localStorage", origin.origin)]
  };
}
function joinedChunks(cookies) {
  const split = new Map;
  for (const cookie of cookies) {
    const [, name, at] = /^(.+)\.(\d+)$/.exec(cookie.name) ?? [];
    if (name === undefined || at === undefined) {
      continue;
    }
    const key = JSON.stringify([cookie.place.scope, cookie.domain, cookie.path, name]);
    const entry = split.get(key) ?? { name, chunks: new Map };
    entry.chunks.set(Number(at), cookie);
    split.set(key, entry);
  }
  return [...split.values()].flatMap(({ name, chunks }) => {
    const first = chunks.get(0);
    if (first === undefined || chunks.size < 2) {
      return [];
    }
    const ordered = [];
    for (let chunk = first;chunk; chunk = chunks.get(ordered.length)) {
      ordered.push(chunk.value);
    }
    return [
      { ...first, name, value: ordered.join(""), place: joinedCookiePlace(first.place, name) }
    ];
  });
}

// ../../packages/browser/src/session/frame-storage.ts
var FRAME_MS = 5000;
var FROZEN_MS = 2000;
var IN_PAGE = {
  walkMs: 4000,
  openMs: 1500,
  batch: 500,
  chars: 4000000,
  rules: TOKEN_RULES
};
var WORLD = "__cyclops_storage";
var WEB_STORAGE = `(() => {
  const items = [];
  const areas = [];
  for (const area of ['localStorage', 'sessionStorage']) {
    let storage = null;
    try { storage = window[area]; } catch {}
    if (storage) areas.push(area);
    for (let at = 0; storage && at < storage.length; at += 1) {
      const name = storage.key(at);
      const value = name === null ? null : storage.getItem(name);
      if (value !== null) items.push({ name, value, area });
    }
  }
  let cookie = '';
  try { cookie = document.cookie; } catch {}
  return { origin: window.origin, items, areas, cookie };
})()`;
var INDEXED_DB = `(async (o) => {
  ${rulesPrelude("o.rules")}
  const end = Date.now() + o.walkMs;
  let room = o.chars;
  let visits = 0;
  const failure = (reason) => Object.assign(new Error(reason), { reason });
  const check = (kept) => {
    room -= kept;
    if (room < 0) throw failure('size');
    visits += 1;
    if (visits % 10000 === 0 && Date.now() > end) throw failure('time');
  };
  const batch = (db, name, after) => new Promise((resolve, reject) => {
    const tx = db.transaction(name, 'readonly');
    const range = after === undefined ? null : IDBKeyRange.lowerBound(after, true);
    const keys = tx.objectStore(name).getAllKeys(range, o.batch);
    const values = tx.objectStore(name).getAll(range, o.batch);
    tx.oncomplete = () => resolve([keys.result, values.result]);
    tx.onabort = () => reject(failure('unreadable'));
  });
  const walkStore = async (db, name) => {
    for (let after; ;) {
      if (Date.now() > end) throw failure('time');
      const [keys, values] = await batch(db, name, after);
      values.forEach((value, at) => {
        walk(value, typeof keys[at] === 'string' ? keys[at] : '', into, check);
      });
      if (values.length < o.batch) return;
      after = keys[keys.length - 1];
    }
  };
  const open = (name) => new Promise((resolve, reject) => {
    let gone = false;
    let late = false;
    const give = () => { late = true; reject(failure('blocked')); };
    const timer = setTimeout(give, o.openMs);
    const request = indexedDB.open(name);
    request.onupgradeneeded = () => { gone = true; request.transaction.abort(); };
    request.onblocked = () => { clearTimeout(timer); give(); };
    request.onerror = () => {
      clearTimeout(timer);
      if (gone) resolve(null); else reject(failure('unreadable'));
    };
    request.onsuccess = () => {
      clearTimeout(timer);
      const db = request.result;
      db.onversionchange = () => { changed.add(db); db.close(); };
      if (late) db.close(); else resolve(db);
    };
  });
  const databases = () => indexedDB.databases().catch((error) => {
    if (error && error.name === 'SecurityError') return [];
    throw error;
  });
  const changed = new WeakSet();
  const read = async (name, again) => {
    const db = await open(name);
    if (db === null) return;
    try {
      for (const store of Array.from(db.objectStoreNames)) await walkStore(db, store);
    } catch (error) {
      if (again || !changed.has(db)) throw error;
      return read(name, true);
    } finally { db.close(); }
  };
  try {
    for (const info of await databases()) {
      if (typeof info.name === 'string') await read(info.name, false);
    }
    return { tokens: into.values() };
  } catch (error) {
    return { failed: error && typeof error.reason === 'string' ? error.reason : 'unreadable' };
  }
})(${JSON.stringify(IN_PAGE)})`;

class Unreadable extends Error {
}
async function framesIn(session) {
  const tree = await frameTreeOf(session).catch(() => null);
  if (tree === null) {
    return [];
  }
  const read = await Promise.all(byOrigin(tree).map((ids) => firstHeld(session, ids)));
  return read.filter((storage) => storage !== null);
}
function byOrigin(tree) {
  const groups = new Map;
  for (const frame of framesOf(tree)) {
    const origin = frame.securityOrigin;
    if (/^https?:\/\//.test(origin)) {
      groups.set(origin, [...groups.get(origin) ?? [], frame.id]);
    }
  }
  return [...groups.values()];
}
async function firstHeld(session, ids) {
  for (const id of ids) {
    const storage = await readFrame(session, id);
    if (storage !== null) {
      return storage;
    }
  }
  return null;
}
async function readFrame(session, frameId) {
  const deadline = Date.now() + FRAME_MS;
  for (let retried = false;; retried = true) {
    const origin = await originNow(session, frameId);
    if (origin === null) {
      return null;
    }
    const read = await withTimeout(readDocument(session, frameId, origin), deadline - Date.now()).catch((error) => error instanceof Error ? error : new Error("unreadable"));
    if (!(read instanceof Error)) {
      return read;
    }
    if (retried || read instanceof Unreadable || Date.now() >= deadline) {
      throw new Error(`a frame's storage could not be read (${read.message})`, { cause: read });
    }
  }
}
async function readDocument(session, frameId, origin) {
  const context = await worldIn(session, frameId, WORLD);
  const own = await webStorageIn(session, context);
  if (own.origin === "null") {
    return null;
  }
  if (own.origin !== origin) {
    throw new Error("the frame changed documents");
  }
  const tokens = indexedDbResultOf(await evaluateIn(session, context, INDEXED_DB));
  return { ...own, tokens };
}
async function frozenStorageValues(cdp, frames) {
  const frameRead = async (frameId) => webStorageIn(cdp, await worldIn(cdp, frameId, WORLD));
  const read = async () => {
    const [{ cookies }, documents] = await Promise.all([
      cdp.send("Network.getAllCookies"),
      Promise.all([...frames].map(frameRead))
    ]);
    return sessionValues({
      cookies: [...cookies.map(jarCookie), ...documents.flatMap((doc) => doc.cookies)],
      items: documents.flatMap((doc) => doc.items),
      tokens: [],
      covered: documents.flatMap((doc) => doc.covered)
    });
  };
  return withTimeout(read(), FROZEN_MS);
}
async function webStorageIn(session, context) {
  return webStorageOf(await evaluateIn(session, context, WEB_STORAGE, true));
}
async function originNow(session, frameId) {
  const tree = await frameTreeOf(session).catch(() => null);
  const frame = tree === null ? undefined : framesOf(tree).find((f) => f.id === frameId);
  return frame === undefined ? null : frame.securityOrigin;
}
function webStorageOf(value) {
  const { origin, items, areas, cookie } = value ?? {};
  const read = areasOf(areas);
  if (typeof origin !== "string" || typeof cookie !== "string" || !Array.isArray(items) || !read) {
    throw new Unreadable("the storage read returned an unexpected shape");
  }
  return {
    origin,
    items: items.filter(isStoredItem).map(({ name, value: text, area }) => ({
      name,
      value: text,
      place: itemPlace(area, origin, name)
    })),
    cookies: documentCookies(cookie, origin),
    covered: [...read.map((area) => areaScope(area, origin)), documentCookieScope(origin)]
  };
}
var FAILURES = new Set(["blocked", "unreadable", "time", "size", "depth"]);
function indexedDbResultOf(value) {
  const { tokens, failed } = value ?? {};
  if (failed !== undefined || !Array.isArray(tokens)) {
    const reason = typeof failed === "string" && FAILURES.has(failed) ? failed : "unreadable";
    throw Object.assign(new Unreadable(`IndexedDB: ${reason}`), { reason });
  }
  return tokens.filter((item) => typeof item === "string");
}
function areasOf(value) {
  if (!Array.isArray(value)) {
    return null;
  }
  const areas = value;
  return areas.every(isArea) ? areas : null;
}
function isArea(area) {
  return area === "localStorage" || area === "sessionStorage";
}
function isStoredItem(item) {
  const { name, value, area } = item ?? {};
  return typeof name === "string" && typeof value === "string" && isArea(area);
}
function originOf(url) {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
}

// ../../packages/browser/src/session/freeze.ts
var FREEZE_TIMEOUT_MS = 2000;
var WORLD2 = "cyclops-mask";
var ignore2 = () => {
  return;
};
var TRANSITIONING = `function (...closed) {
  const busy = (root) =>
    [...root.querySelectorAll('*')].some((el) =>
      el.activeViewTransition != null || (el.shadowRoot != null && busy(el.shadowRoot)));
  return document.activeViewTransition !== null || [document, ...closed].some(busy);
}`;
async function freezePage(cdp) {
  const animated = new Set;
  const onAnimation = ({ animation }) => {
    const node = animation.source?.backendNodeId;
    if (animation.playState !== "finished" && node !== undefined) {
      animated.add(node);
    }
  };
  cdp.on("Animation.animationStarted", onAnimation);
  const paused = new Promise((resolve) => {
    cdp.once("Debugger.paused", () => {
      resolve();
    });
  });
  const thaw = async () => {
    cdp.off("Animation.animationStarted", onAnimation);
    await resume(cdp);
  };
  try {
    await cdp.send("Animation.enable");
    await cdp.send("Animation.setPlaybackRate", { playbackRate: 0 });
    await pauseScript(cdp);
    await withTimeout(paused, FREEZE_TIMEOUT_MS);
    const checked = await withTimeout(idleFrames(cdp), FREEZE_TIMEOUT_MS);
    return { animated, checked, thaw };
  } catch {
    await thaw();
    return null;
  }
}
async function pauseScript(cdp) {
  await cdp.send("Debugger.enable");
  const contextId = await worldIn(cdp, (await frameTreeOf(cdp)).frame.id, WORLD2);
  cdp.send("Runtime.evaluate", { expression: "debugger;", contextId }).catch(ignore2);
}
async function idleFrames(cdp) {
  const tree = await frameTreeOf(cdp);
  const ids = framesOf(tree).map((frame) => frame.id);
  const dom = domFrames((await documentOf(cdp)).root, tree.frame.id);
  if ([...dom.frames].some((frameId) => !ids.includes(frameId))) {
    throw new Error("a frame's document in the DOM that the frame tree doesn't list");
  }
  const states = await Promise.all(ids.map((frameId) => transitioning(cdp, frameId, dom.roots.get(frameId) ?? []).catch(ignore2)));
  await cdp.send("Runtime.releaseObjectGroup", { objectGroup: WORLD2 }).catch(ignore2);
  if (states.includes(true)) {
    throw new Error("a view transition is running");
  }
  return new Set(ids.filter((_, i) => states[i] === false));
}
var documentOf = (cdp) => cdp.send("DOM.getDocument", { depth: -1, pierce: true });
var DOCUMENT_NODE = 9;
function domFrames(document, frameId) {
  const frames = new Set;
  const roots = new Map;
  walk(document, frameId, (node, frame) => {
    if (node.pseudoElements?.some(drawsTransition) === true) {
      throw new Error("a view transition is running");
    }
    if (node.nodeType === DOCUMENT_NODE) {
      frames.add(frame);
    }
    const made = (node.shadowRoots ?? []).filter((root) => !REACHED.has(root.shadowRootType));
    if (made.length > 0) {
      roots.set(frame, [...roots.get(frame) ?? [], ...made.map((root) => root.backendNodeId)]);
    }
  });
  return { frames, roots };
}
var REACHED = new Set(["open", "user-agent"]);
var drawsTransition = (pseudo) => pseudo.pseudoType?.startsWith("view-transition") === true;
function walk(node, frameId, visit) {
  visit(node, frameId);
  for (const below of [...node.shadowRoots ?? [], ...node.children ?? []]) {
    walk(below, frameId, visit);
  }
  if (node.contentDocument !== undefined) {
    if (node.frameId === undefined) {
      throw new Error("a frame's document with no frame id");
    }
    walk(node.contentDocument, node.frameId, visit);
  }
}
async function transitioning(cdp, frameId, roots) {
  const executionContextId = await worldIn(cdp, frameId, WORLD2);
  const resolved = await Promise.all(roots.map((backendNodeId) => cdp.send("DOM.resolveNode", { backendNodeId, executionContextId, objectGroup: WORLD2 })));
  const args = resolved.map(({ object }) => {
    if (object.objectId === undefined) {
      throw new Error("a shadow root that did not resolve");
    }
    return { objectId: object.objectId };
  });
  const read = await cdp.send("Runtime.callFunctionOn", {
    functionDeclaration: TRANSITIONING,
    executionContextId,
    arguments: args,
    returnByValue: true
  });
  if (read.exceptionDetails !== undefined) {
    throw new Error("the check threw");
  }
  return read.result.value !== false;
}
async function resume(cdp) {
  await cdp.send("Debugger.setSkipAllPauses", { skip: true }).catch(ignore2);
  await cdp.send("Debugger.resume").catch(ignore2);
  await cdp.send("Debugger.disable").catch(ignore2);
  await cdp.send("DOM.disable").catch(ignore2);
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 }).catch(ignore2);
  await cdp.send("Animation.disable").catch(ignore2);
}

// ../../packages/browser/src/session/paint-boxes.ts
var MARGIN = 2;
function grown(box, by) {
  return { x: box.x - by, y: box.y - by, width: box.width + 2 * by, height: box.height + 2 * by };
}
var PAINT = `async ({ png, boxes, crop, viewport }) => {
  const image = new Image();
  image.src = 'data:image/png;base64,' + png;
  await image.decode();
  const scale = image.naturalWidth / viewport;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.naturalWidth * crop);
  canvas.height = Math.round(image.naturalHeight * crop);
  const g = canvas.getContext('2d');
  g.drawImage(image, 0, 0);
  g.fillStyle = '#000';
  for (const b of boxes) g.fillRect(b.x * scale, b.y * scale, b.width * scale, b.height * scale);
  return canvas.toDataURL('image/png').split(',')[1];
}`;
var painters = new WeakMap;
function painterFor(browser) {
  let painter = painters.get(browser);
  if (painter === undefined) {
    painter = browser.newContext().then((context) => context.newPage());
    painters.set(browser, painter);
  }
  return painter;
}
async function paintBoxes(page, png, boxes, crop) {
  const browser = page.context().browser();
  if (browser === null) {
    return null;
  }
  const painter = await painterFor(browser);
  const input = {
    png: png.toString("base64"),
    boxes: boxes.map((box) => grown(box, MARGIN)),
    crop,
    viewport: VIEWPORT.width
  };
  const painted = await painter.evaluate(`(${PAINT})(${JSON.stringify(input)})`).catch(() => null);
  return typeof painted === "string" && painted !== "" ? painted : null;
}

// ../../packages/browser/src/session/frame-layout.ts
var VIEWPORT_BOX = { x: 0, y: 0, width: VIEWPORT.width, height: VIEWPORT.height };
var FRAME_HOSTS = new Set(["IFRAME", "FRAME", "OBJECT", "EMBED", "FENCEDFRAME"]);
var PX = /-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?px/gi;
function pxSum(value) {
  return (value.match(PX) ?? []).reduce((sum, px) => sum + Math.abs(Number.parseFloat(px)), 0);
}
function reachOf(value) {
  return 3 * pxSum(value);
}
function inViewport(placed, box, grow) {
  const x = placed.x + box.x - placed.doc.scrollX;
  const y = placed.y + box.y - placed.doc.scrollY;
  return grown({ x, y, width: box.width, height: box.height }, grow);
}
function chainOf(doc, index) {
  let chain = { spread: 0, transformed: false, turned: false, moving: false };
  for (let i = index;i >= 0 && chain !== null; ) {
    const node = doc.nodes[i];
    const layout = node?.layout === undefined ? undefined : doc.layouts[node.layout];
    chain = withAncestor(chain, layout, node?.animated === true);
    i = node !== undefined && node.parent < i ? node.parent : -1;
  }
  return chain;
}
function withAncestor(chain, layout, animated) {
  const moving = chain.moving || animated;
  if (layout === undefined) {
    return { ...chain, moving };
  }
  const filter = styleOf(layout, "filter");
  if (filter.includes("url(") || styleOf(layout, "-webkit-box-reflect") !== "none") {
    return null;
  }
  return {
    spread: chain.spread + reachOf(filter),
    transformed: chain.transformed || isTransformed(layout),
    turned: chain.turned || isTurned(layout),
    moving
  };
}
var OFF_AXIS_2D = [1, 2];
var OFF_AXIS_3D = [1, 2, 3, 4, 6, 7, 8, 9, 11];
function isTurned(layout) {
  const transform = styleOf(layout, "transform");
  const values = /\(([^)]*)\)/.exec(transform)?.[1]?.split(",").map(Number) ?? [];
  const offAxis = transform.startsWith("matrix3d") ? OFF_AXIS_3D : OFF_AXIS_2D;
  return transform !== "none" && offAxis.some((i) => values[i] !== 0) || styleOf(layout, "rotate") !== "none" || styleOf(layout, "offset-path") !== "none";
}
function isTransformed(layout) {
  return styleOf(layout, "transform") !== "none" || styleOf(layout, "rotate") !== "none" || styleOf(layout, "scale") !== "none" || styleOf(layout, "zoom") !== "1";
}
function placeDocuments(docs) {
  const hosted = new Set(docs.flatMap((doc) => doc.nodes.map((node) => node.contentDocument)));
  const roots = docs.filter((_, i) => !hosted.has(i));
  const [root] = roots;
  if (root === undefined || roots.length !== 1) {
    return null;
  }
  const placed = [{ doc: root, x: 0, y: 0, spread: 0 }];
  const covered = [];
  const seen = new Set([root]);
  for (const parent of placed) {
    for (const host of hostsOf(parent.doc)) {
      const frame = placeFrame(parent, host, docs);
      if (frame === null) {
        return null;
      }
      if (frame.kind === "covered") {
        covered.push(frame.box);
      } else if (!seen.has(frame.placed.doc)) {
        seen.add(frame.placed.doc);
        placed.push(frame.placed);
      }
    }
  }
  return { placed, covered };
}
function hostsOf(doc) {
  return doc.layouts.filter((layout) => {
    const node = doc.nodes[layout.node];
    return node !== undefined && (node.contentDocument !== undefined || FRAME_HOSTS.has(node.name));
  });
}
function placeFrame(parent, host, docs) {
  const chain = chainOf(parent.doc, host.node);
  if (chain === null) {
    return null;
  }
  const spread = parent.spread + chain.spread;
  const index = parent.doc.nodes[host.node]?.contentDocument;
  const doc = index === undefined ? undefined : docs[index];
  if (chain.moving) {
    return { kind: "covered", box: VIEWPORT_BOX };
  }
  if (doc === undefined || host.client === undefined || chain.transformed) {
    return { kind: "covered", box: inViewport(parent, host.bounds, spread) };
  }
  const outer = inViewport(parent, host.bounds, 0);
  const placed = {
    doc,
    x: outer.x + host.client.x + pxSum(styleOf(host, "padding-left")),
    y: outer.y + host.client.y + pxSum(styleOf(host, "padding-top")),
    spread
  };
  return { kind: "placed", placed };
}
var RESOURCES = new Set(["PATTERN", "MARKER", "MASK", "CLIPPATH"]);
var CLONERS = new Set(["USE", "FEIMAGE"]);
var UNDRAWN = new Set(["TITLE", "DESC", "METADATA", "STYLE", "SCRIPT"]);
function svgCopies(doc) {
  const holders = textHolders(doc);
  const ids = new Map;
  doc.nodes.forEach((node, i) => {
    const id = node.attributes.get("id");
    if (id !== undefined) {
      ids.set(id, [...ids.get(id) ?? [], i]);
    }
  });
  const copies = doc.nodes.map((node, i) => {
    if (RESOURCES.has(node.name) && holders.has(i)) {
      return "text";
    }
    return CLONERS.has(node.name) ? copyOf(node.attributes, ids, holders) : undefined;
  });
  return strongestCopy(copies);
}
function textHolders(doc) {
  const holders = new Set;
  doc.nodes.forEach((node, i) => {
    for (let at = drawsText(doc, node) ? i : -1;at >= 0 && !holders.has(at); ) {
      holders.add(at);
      const parent = doc.nodes[at]?.parent ?? -1;
      at = parent < at ? parent : -1;
    }
  });
  return holders;
}
function drawsText(doc, node) {
  if (node.name === "FOREIGNOBJECT") {
    return true;
  }
  return node.isText && node.value.trim() !== "" && !UNDRAWN.has(doc.nodes[node.parent]?.name ?? "");
}
function copyOf(attributes, ids, holders) {
  const copies = ["href", "xlink:href"].map((name) => {
    const ref = attributes.get(name)?.trim();
    if (ref === undefined) {
      return;
    }
    const id = ref.startsWith("#") ? fragmentId(ref) : undefined;
    const targets = id === undefined ? undefined : ids.get(id);
    if (targets === undefined) {
      return "elsewhere";
    }
    return targets.some((target) => holders.has(target)) ? "text" : undefined;
  });
  return strongestCopy(copies);
}
function strongestCopy(copies) {
  return copies.includes("text") ? "text" : copies.find((copy) => copy !== undefined);
}
function fragmentId(ref) {
  try {
    return decodeURIComponent(ref.slice(1));
  } catch {
    return;
  }
}

// ../../packages/browser/src/session/secret-boxes.ts
var CONTROLS = new Set(["INPUT", "TEXTAREA", "SELECT", "IMG"]);
var SVG_TEXT = new Set(["TEXT", "TSPAN", "TEXTPATH", "A"]);
function secretBoxes(docs, redactor) {
  const placement = placeDocuments(docs);
  const copies = docs.map(svgCopies);
  if (placement === null || copies.includes("text")) {
    return null;
  }
  const runs = placement.placed.flatMap(runsOf);
  const boxes = maskBoxes(placement, runs, redactor);
  if (boxes === null || boxes.length > 0 && copies.includes("elsewhere")) {
    return null;
  }
  const painted = behindBackdrops(docs, boxes);
  const drawn = {
    runs: runs.map(({ shown, source }) => ({ shown, source })),
    controls: placement.placed.flatMap(({ doc }) => [...controlTexts(doc).values()])
  };
  return painted === null ? null : { boxes: painted, drawn };
}
function maskBoxes(placement, runs, redactor) {
  const boxes = [...placement.covered];
  for (const run of secretRuns(runs, redactor)) {
    const painted = runBoxes(run);
    if (painted === null) {
      return null;
    }
    boxes.push(...painted);
  }
  for (const placed of placement.placed) {
    const controls = controlBoxes(placed, redactor);
    if (controls === null) {
      return null;
    }
    boxes.push(...controls);
  }
  return boxes;
}
function drawsSecret(drawn, matcher) {
  return secretRuns(drawn.runs, matcher).size > 0 || drawn.controls.some((text) => holdsSecret(text, matcher));
}
function behindBackdrops(docs, boxes) {
  const filters = docs.flatMap((doc) => doc.layouts.map((l) => styleOf(l, "backdrop-filter")));
  if (boxes.length === 0) {
    return boxes;
  }
  if (filters.some((filter) => filter.includes("url("))) {
    return null;
  }
  const reach = filters.reduce((sum, filter) => sum + reachOf(filter), 0);
  return boxes.map((box) => grown(box, reach));
}
function runsOf(placed) {
  return placed.doc.layouts.flatMap((layout, i) => {
    if (layout.text === "") {
      return [];
    }
    const node = placed.doc.nodes[layout.node];
    const source = node?.isText === true ? node.value : layout.text;
    return [{ placed, layout, index: i, shown: layout.text, source }];
  });
}
function secretRuns(runs, redactor) {
  const secret = new Set(runs.filter((run) => redactor.matchesSecret(run.shown) || redactor.matchesSecret(run.source)));
  for (const run of [
    ...joinedHolders(runs, (r) => r.shown, redactor),
    ...joinedHolders(runs, (r) => r.source, redactor)
  ]) {
    secret.add(run);
  }
  return secret;
}
function joinedHolders(runs, textOf, redactor) {
  const matches = redactor.looseMatches(runs.map(textOf).join(""));
  if (matches.length === 0) {
    return [];
  }
  let end = 0;
  return runs.filter((run) => {
    const start = end;
    end += textOf(run).replace(/\s+/g, "").length;
    return matches.some((match) => match.start < end && match.end > start);
  });
}
function runBoxes(run) {
  const { placed, layout } = run;
  const chain = chainOf(placed.doc, layout.node);
  if (chain === null) {
    return null;
  }
  const grow = chain.spread + reachOf(styleOf(layout, "text-shadow")) + pxSum(styleOf(layout, "-webkit-text-stroke-width"));
  const turned = styleOf(layout, "writing-mode") !== "horizontal-tb" || svgLoosens(placed.doc, layout);
  const lines = placed.doc.textBoxes.get(run.index) ?? [layout.bounds];
  return lines.map((line) => strip(placed, line, grow, turned ? { ...chain, turned: true } : chain));
}
function svgLoosens(doc, layout) {
  const stroked = styleOf(layout, "stroke") !== "none";
  for (let i = doc.nodes[layout.node]?.parent ?? -1;i >= 0; ) {
    const node = doc.nodes[i];
    if (node === undefined || !SVG_TEXT.has(node.name)) {
      return false;
    }
    if (stroked || node.name === "TEXTPATH" || turnsGlyphs(node.attributes.get("rotate"))) {
      return true;
    }
    i = node.parent < i ? node.parent : -1;
  }
  return false;
}
function turnsGlyphs(rotate) {
  return rotate?.split(/[\s,]+/).some((angle) => angle !== "" && Number(angle) !== 0) ?? false;
}
function strip(placed, box, grow, chain) {
  if (chain.turned || chain.moving) {
    return VIEWPORT_BOX;
  }
  const { y, height } = inViewport(placed, box, placed.spread + grow);
  return { x: 0, y, width: VIEWPORT.width, height };
}
function controlBoxes(placed, redactor) {
  const { doc } = placed;
  const boxes = [];
  for (const [index, text] of controlTexts(doc)) {
    const node = doc.nodes[index];
    const layout = node?.layout === undefined ? undefined : doc.layouts[node.layout];
    const password = node?.attributes.get("type")?.toLowerCase() === "password";
    if (layout === undefined || !(password || holdsSecret(text, redactor))) {
      continue;
    }
    const chain = chainOf(doc, index);
    if (chain === null) {
      return null;
    }
    boxes.push(strip(placed, layout.bounds, chain.spread, chain));
  }
  return boxes;
}
function holdsSecret(text, redactor) {
  return redactor.matchesSecret(text) || redactor.looseMatches(text).length > 0;
}
function controlTexts(doc) {
  const texts = new Map;
  const add = (index, text) => {
    texts.set(index, `${texts.get(index) ?? ""}
${text}`);
  };
  doc.nodes.forEach((node, i) => {
    if (CONTROLS.has(node.name)) {
      const { attributes: a } = node;
      add(i, [node.field, a.get("value"), a.get("placeholder"), a.get("alt")].join(`
`));
    } else if (node.isText && node.layout === undefined) {
      const control = controlAbove(doc, i);
      if (control !== undefined) {
        add(control, node.value);
      }
    }
  });
  return texts;
}
function controlAbove(doc, index) {
  for (let i = doc.nodes[index]?.parent ?? -1;i >= 0 && i < index; ) {
    const node = doc.nodes[i];
    if (node === undefined) {
      return;
    }
    if (CONTROLS.has(node.name)) {
      return i;
    }
    i = node.parent < i ? node.parent : -1;
  }
  return;
}

// ../../packages/browser/src/session/masked-screenshot.ts
var SCREENSHOT_TIMEOUT_MS = 5000;
var CROPS = [1, 0.75, 0.5];
async function maskedScreenshot(mask, unchanged) {
  const { page } = mask;
  const cdp = await page.context().newCDPSession(page).catch(() => null);
  if (cdp === null) {
    return { held: NO_VALUES };
  }
  try {
    const { held, frame } = await frozenCapture(cdp, mask.redactor);
    if (frame === undefined) {
      return { held };
    }
    const png = await fitted(page, frame.png, frame.boxes);
    return png !== undefined && await unchanged() ? { held, shot: { png, drawn: frame.drawn } } : { held };
  } finally {
    await cdp.detach().catch(() => {
      return;
    });
  }
}
async function frozenCapture(cdp, redactor) {
  const frozen = await freezePage(cdp);
  if (frozen === null) {
    return { held: NO_VALUES };
  }
  try {
    const held = await frozenStorageValues(cdp, frozen.checked).catch(() => null);
    if (held === null) {
      return { held: NO_VALUES };
    }
    const fresh = held.values.filter((value) => !redactor.holds(value));
    const matcher = either(redactor, redactorOf(fresh));
    const before = await layoutNow(cdp, matcher, frozen);
    const png = before === null ? null : await viewportPng(cdp, before.layout);
    const after = png === null ? null : await layoutNow(cdp, matcher, frozen);
    if (before === null || png === null || !sameLayout(before.layout, after?.layout)) {
      return { held };
    }
    return { held, frame: { png, boxes: before.layout.boxes, drawn: before.drawn } };
  } finally {
    await frozen.thaw();
  }
}
function either(first, second) {
  return {
    matchesSecret: (text) => first.matchesSecret(text) || second.matchesSecret(text),
    looseMatches: (text) => [...first.looseMatches(text), ...second.looseMatches(text)]
  };
}
async function layoutNow(cdp, redactor, frozen) {
  const metrics = await cdp.send("Page.getLayoutMetrics").catch(() => null);
  const docs = await captureDocuments(cdp, frozen.animated);
  const unchecked = (doc) => !frozen.checked.has(doc.frameId);
  const mask = docs === null || docs.some(unchecked) ? null : secretBoxes(docs, redactor);
  if (metrics === null || mask === null) {
    return null;
  }
  const { pageX, pageY } = metrics.cssVisualViewport;
  return { layout: { scrollX: pageX, scrollY: pageY, boxes: mask.boxes }, drawn: mask.drawn };
}
function sameLayout(before, after) {
  return after !== undefined && JSON.stringify(before) === JSON.stringify(after);
}
async function viewportPng(cdp, at) {
  const clip = { x: at.scrollX, y: at.scrollY, ...VIEWPORT, scale: 1 };
  const shot = await withTimeout(cdp.send("Page.captureScreenshot", { format: "png", clip }), SCREENSHOT_TIMEOUT_MS).catch(() => null);
  return shot === null ? null : Buffer.from(shot.data, "base64");
}
async function fitted(page, png, boxes) {
  for (const crop of CROPS) {
    const painted = await paintBoxes(page, png, boxes, crop);
    if (painted === null) {
      return;
    }
    if (painted.length <= LIMITS.snapshotScreenshotMaxBytes) {
      return painted;
    }
  }
  return;
}

// ../../packages/browser/src/session/snapshot-secrets.ts
var REF = /\[ref=(e[0-9]+)\]/;
var ROLE = /^[^\s"[:]+/;
var NAME2 = /^[^\s"]*\s+("(?:[^"\\]|\\.)*")/;
function redactSnapshot(raw, redactor) {
  const rawLines = raw.split(`
`);
  const lines = rawLines.map((line) => redactor.redact(line));
  const { nodes, joined } = parseTree(lines);
  const secretRefs = new Set;
  let unowned = false;
  for (const node of nodes) {
    if (lines[node.line] !== rawLines[node.line]) {
      unowned ||= addOwner(secretRefs, node.owner);
    }
  }
  const replacements = new Map;
  for (const match of redactor.looseMatches(joined)) {
    const holders = holdersOf(nodes, match.start, match.end);
    unowned ||= holders.length !== 1 || holders[0]?.ref === null;
    for (const node of holders) {
      addOwner(secretRefs, node.ref);
      const replacement = replacements.get(node) ?? { node, placeholders: new Set };
      replacement.placeholders.add(match.placeholder);
      replacements.set(node, replacement);
    }
  }
  return { text: render(lines, [...replacements.values()]), secretRefs: [...secretRefs], unowned };
}
function addOwner(refs, ref) {
  if (ref === null) {
    return true;
  }
  refs.add(ref);
  return false;
}
function holdersOf(nodes, start, end) {
  let deepest = null;
  for (const node of nodes) {
    if (node.ref !== null && node.start <= start && end <= node.end) {
      deepest = node;
    }
  }
  if (deepest !== null) {
    return [deepest];
  }
  return nodes.filter((node) => node.depth === 0 && node.start < end && start < node.end);
}
function parseTree(lines) {
  const nodes = [];
  const stack = [];
  let joined = "";
  let previous = -1;
  const close = (node) => {
    node.end = joined.length;
    node.last = previous;
  };
  lines.forEach((line, index) => {
    const indent = line.search(/\S/);
    if (indent < 0) {
      return;
    }
    for (let top = stack.at(-1);top !== undefined && top.indent >= indent; top = stack.at(-1)) {
      close(top);
      stack.pop();
    }
    const parsed = parseLine(line.trim());
    const ref = REF.exec(line)?.[1] ?? null;
    const owner = ref ?? stack.at(-1)?.owner ?? null;
    const node = {
      line: index,
      last: index,
      indent,
      ref,
      owner,
      role: parsed.role,
      depth: stack.length,
      start: joined.length,
      end: joined.length
    };
    joined += parsed.texts.join("").replace(/\s+/g, "");
    nodes.push(node);
    stack.push(node);
    previous = index;
  });
  stack.forEach(close);
  return { nodes, joined };
}
function parseLine(trimmed) {
  const body = trimmed.startsWith("- ") ? trimmed.slice(2) : trimmed;
  const { key, value } = splitKey(body);
  if (key.startsWith("/")) {
    return { role: key, texts: [] };
  }
  const name = NAME2.exec(key)?.[1];
  return {
    role: ROLE.exec(key)?.[0] ?? "generic",
    texts: [name === undefined ? "" : unquote(name), value === undefined ? "" : unquote(value)]
  };
}
function splitKey(body) {
  if (body.startsWith("'")) {
    return splitQuotedKey(body);
  }
  const colon = body.indexOf(": ");
  if (colon >= 0) {
    return { key: body.slice(0, colon), value: body.slice(colon + 2) };
  }
  return { key: body.endsWith(":") ? body.slice(0, -1) : body };
}
var QUOTED_KEY = /^'((?:[^']|'')*)'(?::(.*))?/s;
function splitQuotedKey(body) {
  const match = QUOTED_KEY.exec(body);
  if (match === null) {
    return { key: body };
  }
  const key = (match[1] ?? "").replaceAll("''", "'");
  const value = match[2]?.trim();
  return value === undefined ? { key } : { key, value };
}
function unquote(value) {
  if (value.startsWith('"')) {
    try {
      const parsed = JSON.parse(value);
      return typeof parsed === "string" ? parsed : value;
    } catch {
      return value;
    }
  }
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replaceAll("''", "'");
  }
  return value;
}
function render(lines, replacements) {
  const at = new Map(replacements.map((r) => [r.node.line, r]));
  const out = [];
  for (let index = 0;index < lines.length; index += 1) {
    const replacement = at.get(index);
    if (replacement === undefined) {
      out.push(lines[index] ?? "");
      continue;
    }
    const { node, placeholders } = replacement;
    const ref = node.ref === null ? "" : ` [ref=${node.ref}]`;
    out.push(`${" ".repeat(node.indent)}- ${node.role}${ref}: ${[...placeholders].join(" ")}`);
    index = node.last;
  }
  return out.join(`
`);
}

// ../../packages/browser/src/session/snapshot.ts
var SNAPSHOT_TIMEOUT_MS = 1e4;
var UNLOADED_FRAME_TIMEOUT_MS = 1000;
var TITLE_CHARS = 500;
var PLAYWRIGHT_REF = /\[ref=((?:f[0-9]+)?e[0-9]+)\]/g;
function renumberRefs(snapshot) {
  const ours = new Map;
  const refs = new Map;
  const text = snapshot.replace(PLAYWRIGHT_REF, (_, theirs) => {
    let ref = ours.get(theirs);
    if (ref === undefined) {
      ref = `e${ours.size + 1}`;
      ours.set(theirs, ref);
      refs.set(ref, theirs);
    }
    return `[ref=${ref}]`;
  });
  return { text, refs };
}
async function observe(page, redactor, screenshot) {
  const { raw, refs } = await snapshotOf2(page);
  const title = await page.title().catch(() => "");
  const redacted = redactSnapshot(raw, redactor);
  const shown = { raw, refs, redacted };
  const { held, shot } = screenshot ? await safeScreenshot(page, redactor, shown) : NO_CAPTURE;
  const state = {
    url: redactor.redactCut(page.url(), 4096),
    title: redactor.redactCut(title, TITLE_CHARS),
    ariaSnapshot: redactor.redactCut(redacted.text, LIMITS.snapshotTextMaxChars)
  };
  return shot === undefined ? { state, raw, refs, held } : { state, raw, refs, held, shot };
}
var NO_CAPTURE = { held: NO_VALUES };
async function snapshotOf2(page) {
  const { text, refs } = renumberRefs(await ariaOf(page));
  return { raw: text, refs };
}
async function ariaOf(page) {
  const read = (timeout) => page.ariaSnapshot({ mode: "ai", timeout });
  const full = () => read(SNAPSHOT_TIMEOUT_MS).catch(() => "");
  const unloaded = page.frames().some((frame) => frame.url() === "");
  return unloaded ? read(UNLOADED_FRAME_TIMEOUT_MS).catch(full) : full();
}
function secretTargets({ raw, refs, redacted }) {
  if (raw === "" || redacted.unowned) {
    return null;
  }
  const targets = redacted.secretRefs.map((ref) => refs.get(ref));
  return targets.includes(undefined) ? null : targets.filter((t) => t !== undefined);
}
async function safeScreenshot(page, redactor, shown) {
  const targets = secretTargets(shown);
  if (targets === null) {
    return NO_CAPTURE;
  }
  const unchanged = async () => {
    const after = await snapshotOf2(page);
    const now = secretTargets({ ...after, redacted: redactSnapshot(after.raw, redactor) });
    return now?.every((target) => targets.includes(target)) ?? false;
  };
  return maskedScreenshot({ page, redactor }, unchanged);
}
function snapshotLine(raw, ref) {
  return raw.split(`
`).find((line) => line.includes(`[ref=${ref}]`)) ?? "";
}

// ../../packages/browser/src/session/destructive.ts
var DESTRUCTIVE = new RegExp([
  "pay(?: now)?",
  "purchase",
  "buy(?: now)?",
  "place (?:(?:your|my|the) )?order",
  "complete (?:(?:your|my|the) )?(?:purchase|order|payment)",
  "check ?out",
  "confirm (?:(?:your|my|the) )?(?:payment|purchase|order|transfer)",
  "subscribe",
  "upgrade (?:now|plan|to)",
  "delete (?:(?:my|your|the|this) )?(?:account|organi[sz]ation|workspace|team|everything|all data)",
  "(?:close|deactivate|terminate|remove) (?:(?:my|your|the|this) )?account",
  "cancel (?:(?:my|your|the|this) )?(?:subscription|plan|account|membership)",
  "send(?: (?:money|payment|invite|invitation|email|message))?",
  "transfer(?: funds| money)?",
  "withdraw",
  "wire",
  "donate"
].map((phrase) => `(?:${phrase})`).join("|"), "i");
var BOUNDED = new RegExp(`(?<![\\p{L}\\p{N}])(?:${DESTRUCTIVE.source})(?![\\p{L}\\p{N}])`, "iu");
function destructivePhrase(text) {
  return BOUNDED.exec(text)?.[0] ?? null;
}
var SIGN_OUT = /(?<![\p{L}\p{N}])(?:sign[\s-]?out|log[\s-]?(?:out|off))(?![\p{L}\p{N}])/iu;
function signOutPhrase(text) {
  return SIGN_OUT.exec(text)?.[0] ?? null;
}
var TEXT_TIMEOUT_MS = 2000;
var MAX_TEXT = 4000;
var MAX_BUTTONS = 10;
var CONTROL = "a, button, summary, [role=button], [role=link], [role=menuitem], [role=menuitemcheckbox], " + "[role=menuitemradio], [role=option], [role=tab]";
function readTexts(target, control) {
  let around = null;
  for (let at = target;at && !around; at = at.getRootNode().host) {
    around = at.closest(control);
  }
  const judged = around ?? target;
  const text = judged.innerText ?? judged.textContent ?? "";
  const inside = [...around?.querySelectorAll("*") ?? []].filter((element) => {
    const drawn = element.tagName === "title" ? element.parentElement : element;
    return (!text.trim() || element.closest(control) === around) && drawn?.checkVisibility();
  });
  const names = [judged, target, ...inside].flatMap((element) => [
    ...["aria-label", "title", "alt"].map((name) => element.getAttribute(name)),
    (element.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((id) => element.ownerDocument.getElementById(id)?.textContent ?? "").join(" ").trim(),
    element.tagName === "title" ? element.textContent : null
  ]);
  const values = [target, judged].map((element) => element.getAttribute("value"));
  return [[...values, text], names].map((parts) => parts.filter(Boolean).join(" | "));
}
async function targetText(target, snapshotLine) {
  const read = () => target.evaluate(readTexts, CONTROL, { timeout: TEXT_TIMEOUT_MS });
  const texts = await read().catch(read);
  return [snapshotLine, ...texts].map((text) => text.slice(0, MAX_TEXT)).join(" | ");
}
async function submitText(target) {
  const form = target.locator("xpath=ancestor-or-self::form[1]");
  const buttons = form.locator("button, input[type=submit], input[type=image]");
  const count = Math.min(await buttons.count().catch(() => 0), MAX_BUTTONS);
  const texts = await Promise.all(Array.from({ length: count }, (_, i) => targetText(buttons.nth(i), "")));
  return texts.join(" ").slice(0, MAX_TEXT);
}
var ADDRESSES = [
  { of: "a[@href]", name: "href" },
  { of: "form[@action]", name: "action" },
  { of: "*[@formaction]", name: "formaction" }
];
async function leadsToSignOut(target, pageUrl) {
  const addresses = await Promise.all(ADDRESSES.map(async ({ of, name }) => {
    const holder = target.locator(`xpath=ancestor-or-self::${of}[1]`);
    const held = await holder.count().catch(() => 0) > 0;
    return held ? holder.getAttribute(name, { timeout: TEXT_TIMEOUT_MS }).catch(() => null) : null;
  }));
  return addresses.some((address) => {
    const url = address === null ? null : URL.parse(address, pageUrl);
    return url !== null && isSignOutPath(url.pathname);
  });
}

// ../../packages/browser/src/session/target-actions.ts
var NAVIGATION_TIMEOUT_MS = 30000;
var ACTION_TIMEOUT_MS = 1e4;
var SETTLE_TIMEOUT_MS = 5000;
var FRAME_FOCUS_TIMEOUT_MS = 2000;
var ACTIVATING_KEYS = new Set(["enter", "numpadenter", "space"]);
var MODIFIER_KEYS = new Set(["shift", "control", "alt", "meta", "controlormeta"]);
var TEXT_FIELD = /^\s*-\s*(?:textbox|searchbox)\b/;
var SIGN_OUT_REFUSAL = "signing out is refused: it would end the logged-in session the rest of the exploration needs";
async function navigate(ctx, raw) {
  const target = ctx.policy.resolve(raw, ctx.page.url());
  if (target === null) {
    throw new CommandError("navigation_blocked", "the URL is not http(s) on an allowed host");
  }
  if (isSignOutPath(new URL(target).pathname)) {
    throw new CommandError("destructive_action", SIGN_OUT_REFUSAL);
  }
  try {
    const response = await ctx.page.goto(target, { timeout: NAVIGATION_TIMEOUT_MS });
    return response?.status() ?? null;
  } catch (error) {
    assertFrames(ctx);
    throw error;
  }
}
async function clickOn(ctx, { target, line }) {
  refuseDestructive(await targetText(target, line));
  await refuseSignOut(ctx, target);
  await target.click({ timeout: ACTION_TIMEOUT_MS });
}
async function fillOn(ctx, target, text) {
  refuseSecret(ctx, [text]);
  await target.fill(text, { timeout: ACTION_TIMEOUT_MS });
}
async function selectOn(ctx, target, values) {
  refuseSecret(ctx, values);
  await target.selectOption([...values], { timeout: ACTION_TIMEOUT_MS });
}
async function pressOn(ctx, key, on) {
  const how = activation(key);
  if (on === null) {
    if (how !== null) {
      await refuseFocused(ctx, how);
    }
    await ctx.page.keyboard.press(key);
    return;
  }
  const { target, line } = on;
  if (how !== null) {
    await refuseActivation(ctx, { target, how, line });
    await target.focus({ timeout: ACTION_TIMEOUT_MS });
    const took = await target.evaluate((element) => element.matches(":focus"));
    if (!took) {
      await refuseFocused(ctx, how);
    }
  }
  await target.press(key, { timeout: ACTION_TIMEOUT_MS });
}
async function settle2(ctx) {
  await ctx.page.waitForLoadState("load", { timeout: SETTLE_TIMEOUT_MS }).catch(() => {
    return;
  });
  assertFrames(ctx);
}
async function refuseFocused(ctx, how) {
  for (const target of await focusedElements(ctx.page)) {
    await refuseActivation(ctx, { target, how, line: "" });
  }
}
async function focusedElements(page) {
  const own = await page.locator(":focus").all();
  if (own.length > 0) {
    return own;
  }
  const frames = page.frames().filter((frame) => frame !== page.mainFrame());
  const held = await Promise.all(frames.map((frame) => withTimeout(frame.locator(":focus").all(), FRAME_FOCUS_TIMEOUT_MS).catch(() => null)));
  if (held.includes(null)) {
    throw new CommandError("destructive_action", "the focus may be in a frame that cannot be read: press the key with a ref");
  }
  return held.flatMap((focused) => focused ?? []);
}
function activation(key) {
  const keys = key.toLowerCase().split("+");
  const activating = keys.filter((k) => ACTIVATING_KEYS.has(k));
  if (activating.length === 0) {
    return null;
  }
  if (keys.filter((k) => !MODIFIER_KEYS.has(k)).length > 1) {
    throw new CommandError("destructive_action", "Enter and Space can only be combined with Shift, Control, Alt or Meta: press other keys on their own");
  }
  return activating.includes("space") ? "presses" : "submits";
}
async function refuseActivation(ctx, { target, how, line }) {
  if (how === "presses" && TEXT_FIELD.test(line)) {
    return;
  }
  const form = how === "submits" ? await submitText(target) : "";
  refuseDestructive(`${await targetText(target, line)} ${form}`);
  await refuseSignOut(ctx, target);
}
function refuseSecret(ctx, values) {
  if (values.some((value) => ctx.redactor.matchesSecret(value))) {
    throw new CommandError("secret_in_argument", "the value matches a secret");
  }
}
function refuseDestructive(text) {
  const phrase = destructivePhrase(text);
  if (phrase !== null) {
    throw new CommandError("destructive_action", `"${phrase}" is on the destructive-action list`);
  }
  if (signOutPhrase(text) !== null) {
    throw new CommandError("destructive_action", SIGN_OUT_REFUSAL);
  }
}
async function refuseSignOut(ctx, target) {
  if (await leadsToSignOut(target, ctx.page.url())) {
    throw new CommandError("destructive_action", SIGN_OUT_REFUSAL);
  }
}
function assertFrames(ctx) {
  const outside = ctx.policy.frameViolation(ctx.page);
  if (outside !== null) {
    throw new CommandError("navigation_blocked", `the page reached ${outside}, outside the allowed hosts`);
  }
}

// ../../packages/browser/src/session/actions.ts
async function runAction(ctx, command) {
  switch (command.type) {
    case "navigate":
      await navigate(ctx, command.url);
      break;
    case "click":
      await clickOn(ctx, await targetOf(ctx, command.ref));
      break;
    case "fill":
      await fillOn(ctx, await resolveRef(ctx, command.ref), command.text);
      break;
    case "select":
      await selectOn(ctx, await resolveRef(ctx, command.ref), command.values);
      break;
    case "press":
      await pressOn(ctx, command.key, command.ref === undefined ? null : await targetOf(ctx, command.ref));
      break;
  }
  await settle2(ctx);
}
async function targetOf(ctx, ref) {
  return { target: await resolveRef(ctx, ref), line: snapshotLine(ctx.lastSnapshot, ref) };
}
async function resolveRef(ctx, ref) {
  const theirs = ctx.refs.get(ref);
  if (theirs === undefined) {
    throw new CommandError("unknown_ref", `${ref} is not in the latest snapshot`);
  }
  const target = ctx.page.locator(`aria-ref=${theirs}`);
  const count = await target.count().catch(() => 0);
  if (count !== 1) {
    throw new CommandError("unknown_ref", `${ref} is not in the latest snapshot`);
  }
  return target;
}

// ../../packages/browser/src/session/kept-look.ts
async function settledLook({ look, read }, secrets, last) {
  const seen = await look();
  const after = await read();
  const added = secrets.addSession([seen.held, after]);
  const tokens = new Set([...after.tokens, ...seen.held.tokens]);
  return { seen, state: keptLook(seen, added, tokens, last) };
}
function keptLook(seen, added, tokens, last) {
  const { shot, state } = seen;
  const withShot = shot === undefined ? state : { ...state, screenshotPng: shot.png };
  if (added.length === 0) {
    return withShot;
  }
  if (added.some((value) => tokens.has(value)) || mayHaveShown(seen, added)) {
    return null;
  }
  const masked = new Set(seen.held.values);
  const unmasked = added.filter((value) => !masked.has(value));
  if (shot === undefined || !drawsSecret(shot.drawn, redactorOf(unmasked))) {
    return withShot;
  }
  return last ? state : null;
}
function mayHaveShown(seen, added) {
  const only = redactorOf(added);
  return [seen.raw, seen.state.title, seen.state.url].some((text) => holdsSecret(text, only));
}

// ../../packages/browser/src/session/net-errors.ts
var GATEWAY_ERRORS = new Set([502, 503, 504]);
var isGatewayError = (status) => GATEWAY_ERRORS.has(status);
var isNetworkError = (error) => messageHas(error, /\bnet::ERR_/);
var isProxyError = (error) => messageHas(error, /\bnet::ERR_PROXY_/);
var messageHas = (error, pattern) => error instanceof Error && pattern.test(error.message);

// ../../packages/browser/src/session/storage-read.ts
var CLOSED_MS = 5000;
var STATE_CHARS = 8000000;
var MAX_ORIGINS = 200;

class StorageReader {
  context;
  pages = new WeakMap;
  frames = new WeakMap;
  visited = new Set;
  constructor(context) {
    this.context = context;
    const watch = (page) => {
      page.on("framenavigated", (frame) => {
        this.remember(frame.url());
      });
    };
    context.pages().forEach(watch);
    context.on("page", watch);
  }
  async read() {
    const sessions = (await Promise.all(this.context.pages().map((page) => this.sessionsOf(page)))).flat();
    const [cookies, origins] = await Promise.all([
      this.cookies(sessions[0]),
      this.origins(sessions)
    ]);
    return {
      cookies: [...cookies, ...origins.flatMap((origin) => origin.cookies)],
      items: origins.flatMap((origin) => origin.items),
      tokens: origins.flatMap((origin) => origin.tokens),
      covered: origins.flatMap((origin) => origin.covered)
    };
  }
  async cookies(session) {
    const read = await session?.send("Network.getAllCookies").catch(() => null);
    return (read?.cookies ?? await this.context.cookies()).map(jarCookie);
  }
  async origins(sessions) {
    const open = (await Promise.all(sessions.map(framesIn))).flat();
    const read = new Set(open.map((storage) => storage.origin));
    return [...open, ...await this.closedOrigins(read)];
  }
  async sessionsOf(page) {
    const children = page.frames().filter((frame) => frame.parentFrame() !== null);
    const sessions = await Promise.all([
      this.sessionOfPage(page),
      ...children.map((frame) => this.sessionOfFrame(frame))
    ]);
    return sessions.filter((session) => session !== null);
  }
  sessionOfPage(page) {
    let session = this.pages.get(page);
    if (session === undefined) {
      session = this.context.newCDPSession(page).catch(() => null);
      this.pages.set(page, session);
    }
    return session;
  }
  remember(url) {
    const origin = originOf(url);
    if (!/^https?:\/\//.test(origin)) {
      return;
    }
    this.visited.delete(origin);
    this.visited.add(origin);
    const oldest = this.visited.values().next().value;
    if (this.visited.size > MAX_ORIGINS && oldest !== undefined) {
      this.visited.delete(oldest);
    }
  }
  async closedOrigins(read) {
    if ([...this.visited].every((origin) => read.has(origin))) {
      return [];
    }
    const closed = (origin) => !read.has(origin);
    const state = await boundedStorageState(this.context, CLOSED_MS, closed);
    return state.origins.map(originStorage);
  }
  sessionOfFrame(frame) {
    const origin = originOf(frame.url());
    const known = this.frames.get(frame);
    if (known?.origin === origin) {
      return known.session;
    }
    known?.session.then((session) => session?.detach()).catch(() => {
      return;
    });
    const session = this.context.newCDPSession(frame).catch(() => null);
    this.frames.set(frame, { origin, session });
    return session;
  }
}
async function boundedStorageState(context, ms, keep = () => true) {
  const state = await withTimeout(context.storageState({ indexedDB: true }), ms).catch(() => {
    throw new Error("the session storage could not be read in time");
  });
  const origins = state.origins.filter((origin) => keep(origin.origin));
  const chars = origins.reduce((sum, origin) => sum + JSON.stringify(origin.localStorage).length + JSON.stringify(indexedDbOf(origin) ?? []).length, 0);
  if (chars > STATE_CHARS) {
    throw new Error("the session storage is too large to read whole");
  }
  return { ...state, origins };
}

// ../../packages/browser/src/session/login.ts
var NAVIGATION_TIMEOUT_MS2 = 30000;
var ACTION_TIMEOUT_MS2 = 1e4;
var LEAVE_TIMEOUT_MS = 15000;
var FORM_TIMEOUT_MS = 1e4;
var STATE_TIMEOUT_MS = 1e4;
var MAX_INPUTS = 50;
var PASSWORD = "input[type=password]:visible";
var LOGIN_PASSWORDS = [
  'input[type=password][autocomplete~="current-password" i]:visible',
  'input[type=password]:not([autocomplete~="new-password" i]):visible'
];
var FILLABLE = ':enabled:read-write:not([aria-disabled="true" i])';
var USERNAME = [
  'input[autocomplete~="username" i]:visible',
  'input[autocomplete~="email" i]:visible',
  "input[type=email]:visible"
].join(", ");
var TEXTUAL = new Set(["", "text", "email", "tel"]);
async function runLogin(browser, policy, guard, input) {
  if (!policy.allows(input.loginUrl)) {
    return { ok: false, reason: "the login URL is not on the allowed hosts" };
  }
  const context = await browser.newContext(CONTEXT_OPTIONS);
  try {
    await guard(context);
    const page = await context.newPage();
    const failure = await logInOn(page, policy, input);
    if (failure !== null) {
      return { ok: false, reason: failure };
    }
    const landing = page.url();
    return { ok: true, landing, state: await boundedStorageState(context, STATE_TIMEOUT_MS) };
  } finally {
    await context.close();
  }
}
async function logInOn(page, policy, input) {
  try {
    await page.goto(input.loginUrl, { timeout: NAVIGATION_TIMEOUT_MS2 });
    const failure = await fillForm(page, policy, input);
    if (failure !== null) {
      return failure;
    }
    const navigated = nextNavigation(page);
    await submit(page);
    return await leftLogin(page, policy, input.loginUrl, navigated);
  } catch (error) {
    if (isProxyError(error)) {
      throw error;
    }
    return error instanceof Error ? error.message.split(`
`)[0] ?? "" : "login failed";
  }
}
async function fillForm(page, policy, input) {
  const left = "the login page left the allowed hosts";
  if (policy.frameViolation(page) !== null) {
    return left;
  }
  const password = page.locator(PASSWORD).first();
  const shown = await password.waitFor({ state: "visible", timeout: FORM_TIMEOUT_MS }).then(() => true).catch(() => false);
  if (policy.frameViolation(page) !== null) {
    return left;
  }
  if (!shown) {
    return "the login page has no visible password field";
  }
  if (input.username !== "") {
    const user = await usernameField(page);
    if (user === null) {
      return "the login page has no username field";
    }
    await user.fill(input.username, { timeout: ACTION_TIMEOUT_MS2 });
  }
  const form = await loginForm(page);
  const ready = form.own(`${form.password}${FILLABLE}`).first();
  await ready.fill(input.password, { timeout: ACTION_TIMEOUT_MS2 });
  return null;
}
async function loginForm(page) {
  const password = await loginField(page);
  const holding = page.locator("form", { has: page.locator(password) });
  const once = holding.filter({ hasNot: page.locator(PASSWORD).nth(1) });
  const form = (await once.count() > 0 ? once : holding).first();
  if (await form.count() > 0) {
    return { own: (css) => form.locator(css), password };
  }
  const outside = (css) => css.split(", ").map((one) => `${one}:not(form *)`);
  return { own: (css) => page.locator(outside(css).join(", ")), password };
}
async function loginField(page) {
  for (const css of LOGIN_PASSWORDS) {
    if (await page.locator(css).count() > 0) {
      return css;
    }
  }
  return PASSWORD;
}
async function submit(page) {
  const form = await loginForm(page);
  const button = form.own("button[type=submit]:visible, input[type=submit]:visible").first();
  if (await button.count() > 0) {
    await button.click({ timeout: ACTION_TIMEOUT_MS2 });
  } else {
    await form.own(form.password).first().press("Enter", { timeout: ACTION_TIMEOUT_MS2 });
  }
}
function nextNavigation(page) {
  let happened = false;
  const done = page.waitForEvent("framenavigated", {
    predicate: (frame) => frame === page.mainFrame(),
    timeout: ACTION_TIMEOUT_MS2 + LEAVE_TIMEOUT_MS
  }).then(() => {
    happened = true;
  }, () => {
    return;
  });
  return { done, happened: () => happened };
}
async function usernameField(page) {
  const form = await loginForm(page);
  const preferred = form.own(USERNAME).first();
  if (await preferred.count() > 0) {
    return preferred;
  }
  const inputs = form.own('input:not([autocomplete~="one-time-code" i]):visible');
  const types = await inputTypes(inputs);
  const before = types.slice(0, Math.max(types.indexOf("password"), 0));
  const last = before.findLastIndex((type) => TEXTUAL.has(type));
  return last === -1 ? null : inputs.nth(last);
}
async function inputTypes(inputs) {
  const read = await inputs.evaluateAll((all, max) => all.slice(0, max).map((input) => input.getAttribute("type")), MAX_INPUTS);
  return (Array.isArray(read) ? read : []).slice(0, MAX_INPUTS).map((type) => typeof type === "string" ? type.toLowerCase() : "");
}
async function leftLogin(page, policy, loginUrl, navigated) {
  const onLogin = (url) => samePath(url.href, loginUrl);
  const left = page.waitForURL((url) => !onLogin(url), { timeout: LEAVE_TIMEOUT_MS }).catch(() => {
    return;
  });
  await Promise.race([left, navigated.done]);
  await page.waitForLoadState("load", { timeout: LEAVE_TIMEOUT_MS }).catch(() => {
    return;
  });
  const stayed = onLogin(new URL(page.url()));
  if (stayed && !navigated.happened()) {
    return "still on the login page after submitting";
  }
  if (policy.frameViolation(page) !== null) {
    return "login left the allowed hosts";
  }
  const hidden = await page.locator(PASSWORD).first().waitFor({ state: "hidden", timeout: ACTION_TIMEOUT_MS2 }).then(() => true).catch(() => false);
  if (hidden) {
    return null;
  }
  return stayed ? "still on the login page after submitting" : "a password field is still visible after login";
}
function samePath(a, b) {
  try {
    const x = new URL(a);
    const y = new URL(b);
    return x.origin === y.origin && x.pathname.replace(/\/$/, "") === y.pathname.replace(/\/$/, "");
  } catch {
    return false;
  }
}

// ../../packages/browser/src/session/page-events.ts
var MAX_BLOCKED = 50;
var MAX_ERRORS = 20;
var ERROR_CHARS = 1000;
var HOST_CHARS = 300;

class PageEvents {
  live = { blocked: [], errors: [] };
  held = { blocked: [], errors: [] };
  addBlocked(blocked) {
    addBlocked(this.live, blocked);
  }
  watch(page) {
    page.on("console", (message) => {
      if (message.type() === "error") {
        this.addError(message.text());
      }
    });
    page.on("pageerror", (error) => {
      this.addError(error.message);
    });
  }
  addError(text) {
    if (this.live.errors.length < MAX_ERRORS) {
      this.live.errors.push(text);
    }
  }
  hold() {
    for (const blocked of this.live.blocked) {
      addBlocked(this.held, blocked);
    }
    const room = MAX_ERRORS - this.held.errors.length;
    this.held.errors.push(...this.live.errors.slice(0, Math.max(0, room)));
    this.live = { blocked: [], errors: [] };
  }
  release(redactor) {
    const out = {
      blocked: this.held.blocked.map((b) => ({
        host: redactor.redactCut(b.host, HOST_CHARS),
        via: b.via
      })),
      consoleErrors: this.held.errors.map((text) => redactor.redactCut(text, ERROR_CHARS))
    };
    this.held = { blocked: [], errors: [] };
    return out;
  }
  clear() {
    this.live = { blocked: [], errors: [] };
    this.held = { blocked: [], errors: [] };
  }
}
function addBlocked(batch, blocked) {
  const known = batch.blocked.some((b) => b.host === blocked.host && b.via === blocked.via);
  if (!known && batch.blocked.length < MAX_BLOCKED) {
    batch.blocked.push(blocked);
  }
}

// ../../packages/browser/src/session/recording.ts
import { rm } from "node:fs/promises";

// ../../packages/browser/src/artifacts.ts
import { createReadStream as createReadStream2 } from "node:fs";
import { stat } from "node:fs/promises";
async function buildManifest(files) {
  const manifest = [];
  for (const file of files) {
    const { size } = await stat(file.path);
    manifest.push({
      name: file.name,
      kind: file.kind,
      contentType: file.contentType,
      size,
      crc32c: await crc32cOfFile(file.path)
    });
  }
  const problems = manifestViolations(manifest);
  if (problems.length > 0 || manifest.some((entry) => entry.size < 1)) {
    throw new Error(`recording artifacts refused: ${problems.join("; ") || "empty file"}`);
  }
  return { manifest, files: Object.fromEntries(files.map((f) => [f.name, f.path])) };
}
async function crc32cOfFile(path) {
  const crc = new Crc32c;
  for await (const chunk of createReadStream2(path)) {
    crc.update(chunk);
  }
  return crc.digestBase64();
}

// ../../packages/browser/src/trace/scrub.ts
import { open as open2, readFile, stat as stat2 } from "node:fs/promises";

// ../../packages/browser/src/trace/data-urls.ts
var BACKSLASH = String.raw`(?:\\|&#0*92;?|&#[xX]0*5[cC];?|&bsol;)`;
function spelled(plain, hex, decimal, octal) {
  const escape = String.raw`${BACKSLASH}(?:(?:x|u\{?)?0*(?:${hex})\}?[ \f]?|0*(?:${octal}))`;
  const reference = String.raw`&#(?:0*(?:${decimal})|[xX]0*(?:${hex}));?`;
  return `(?:${plain}|${escape}|${reference})`;
}
function gapIn(withTab) {
  const backslashed = withTab ? "[tnr\\n\\r\\f]" : "[nr\\n\\r\\f]";
  return spelled(String.raw`[\t\n\r]|&(?:Tab|NewLine);|${BACKSLASH}${backslashed}`, "9|[aAdD]", "9|10|13", "11|12|15");
}
var MAX_GAPS = 16;
var MAX_MIDDLE = 4096;
var GAP_UNIT = String.raw`(?:\r\n|(?!\r\n)(?:` + gapIn(true) + "))";
var GAP = `${GAP_UNIT}{0,${String(MAX_GAPS)}}`;
var T = spelled(`[tT]|${BACKSLASH}[tT]`, "[57]4", "116|84", "164|124");
var MIDDLE = `${gapIn(false)}{0,${String(MAX_MIDDLE)}}${T}(?:${gapIn(false)}|${T}){0,${String(MAX_MIDDLE)}}`;
var LONG_MIDDLE = `(?:${gapIn(false)}|${T}){${String(MAX_MIDDLE)}}`;
var A = spelled("[aA]", "[46]1", "97|65", "141|101");
var COLON = spelled(`:|${BACKSLASH}:|&colon;`, "3[aA]", "58", "72");
var LONG_GAP = `${GAP_UNIT}{${String(MAX_GAPS + 1)}}`;
var SCHEME = `${spelled("[dD]", "[46]4", "100|68", "144|104")}(?:${GAP}${A}(?:${MIDDLE}${A}(?:${GAP}${COLON}|${LONG_GAP})|${LONG_MIDDLE})|${LONG_GAP})`;
var DATA_URL_IN_TEXT = new RegExp(String.raw`${SCHEME}[^,"']*(?:(?:"[^"]{0,256}"|'[^']{0,256}')[^,"']*)*,?[^)"'\\]*(?:\\[\s\S][^)"'\\]*)*`, "g");
var DATA_URL_IN_VALUE = new RegExp(String.raw`${SCHEME}[\s\S]*`);
var NO_DATA = "data:,";
var B64 = String.raw`[A-Za-z0-9+/_=-]|\\/|\\u00(?:2[bBfF]|3[dD])|%(?:2[bBfF]|3[dD])`;
var WRAP = String.raw`(?:[\r\n]|\\[nr])(?:[ \t]|\\t){0,16}`;
var RUN = new RegExp(String.raw`(?:${B64})(?:(?:${WRAP}){0,4}(?:${B64}))*`, "g");
var B64_CHAR = new RegExp(B64, "g");
var MIN_RUN = 256;
function cutBase64Runs(text) {
  return text.replace(RUN, (run) => run.length >= MIN_RUN && (run.match(B64_CHAR)?.length ?? 0) >= MIN_RUN ? "" : run);
}

// ../../packages/browser/src/strings-in.ts
function stringsIn(value, maxDepth, depth = 0) {
  if (typeof value === "string") {
    return [value];
  }
  if (depth > maxDepth || value === null || typeof value !== "object") {
    return [];
  }
  return Object.values(value).flatMap((inner) => stringsIn(inner, maxDepth, depth + 1));
}

// ../../packages/browser/src/trace/snapshot-text.ts
var MAX_DEPTH = 256;

class SnapshotTexts {
  byFrame = new Map;
  postOrder = new WeakMap;
  add(frameId, html) {
    const snapshots = this.byFrame.get(frameId) ?? [];
    snapshots.push(html);
    this.byFrame.set(frameId, snapshots);
    return this.texts(html, snapshots, snapshots.length - 1, 0);
  }
  replaceLast(frameId, html) {
    const snapshots = this.byFrame.get(frameId) ?? [];
    snapshots.splice(-1, 1, html);
    this.byFrame.set(frameId, snapshots);
    return this.texts(html, snapshots, snapshots.length - 1, 0);
  }
  texts(node, snapshots, index, depth) {
    if (typeof node === "string") {
      return [node];
    }
    if (!Array.isArray(node) || depth > MAX_DEPTH) {
      return [];
    }
    if (Array.isArray(node[0])) {
      const target = this.resolve(node[0], snapshots, index);
      return target === null ? [] : this.texts(target.node, snapshots, target.index, depth + 1);
    }
    if (typeof node[0] !== "string") {
      return [];
    }
    return node.slice(2).flatMap((child) => this.texts(child, snapshots, index, depth + 1));
  }
  resolve(reference, snapshots, index) {
    const [ago, nodeIndex] = reference;
    if (typeof ago !== "number" || typeof nodeIndex !== "number") {
      return null;
    }
    const at = index - ago;
    const html = snapshots[at];
    if (at < 0 || at > index || html === undefined) {
      return null;
    }
    const nodes = this.nodesOf(html);
    return nodeIndex >= 0 && nodeIndex < nodes.length ? { node: nodes[nodeIndex], index: at } : null;
  }
  nodesOf(html) {
    if (typeof html !== "object" || html === null) {
      return [];
    }
    const cached = this.postOrder.get(html);
    if (cached !== undefined) {
      return cached;
    }
    const nodes = [];
    const visit = (node, depth) => {
      if (typeof node === "string") {
        nodes.push(node);
      } else if (Array.isArray(node) && typeof node[0] === "string" && depth <= MAX_DEPTH) {
        node.slice(2).forEach((child) => {
          visit(child, depth + 1);
        });
        nodes.push(node);
      }
    };
    visit(html, 0);
    this.postOrder.set(html, nodes);
    return nodes;
  }
}
function blankTexts(node, depth = 0) {
  if (typeof node === "string") {
    return "";
  }
  if (!Array.isArray(node) || typeof node[0] !== "string" || depth > MAX_DEPTH) {
    return node;
  }
  return [node[0], node[1], ...node.slice(2).map((child) => blankTexts(child, depth + 1))];
}

// ../../packages/browser/src/trace/event-filter.ts
var TAG = /<[^>]*>/g;
var MAX_DEPTH2 = 64;

class EventFilter {
  redactor;
  snapshots = new SnapshotTexts;
  dropped = new Set;
  ownReads = new Set;
  unreadable = false;
  constructor(redactor) {
    this.redactor = redactor;
  }
  lost() {
    this.unreadable = true;
  }
  kept(event) {
    const snapshot = snapshotOf3(event);
    if (snapshot === null) {
      const own = this.withoutOwnResult(event);
      return this.holdsAny(own) ? null : own;
    }
    const { frameId, html } = snapshot;
    let shown = html;
    if (this.holds(this.snapshots.add(frameId, html))) {
      shown = blankTexts(html);
      if (this.holds(this.snapshots.replaceLast(frameId, shown))) {
        this.dropped.add(frameId);
      }
    }
    const out = withHtml(event, shown);
    if (this.unreadable || this.dropped.has(frameId) || this.holdsAny(out)) {
      this.dropped.add(frameId);
      return null;
    }
    return out;
  }
  withoutOwnResult(event) {
    const { type, callId, class: owner, method } = event ?? {};
    if (typeof callId !== "string") {
      return event;
    }
    if (type === "before" && OWN_READS.has(`${String(owner)}.${String(method)}`)) {
      this.ownReads.add(callId);
    }
    return type === "after" && this.ownReads.has(callId) ? { ...event, result: {} } : event;
  }
  holdsAny(event) {
    return this.holds(stringsIn(event, MAX_DEPTH2).map((value) => value.replace(TAG, "")));
  }
  holds(texts) {
    return this.redactor.looseMatches(texts.join("")).length > 0;
  }
}
var OWN_READS = new Set(["BrowserContext.storageState", "BrowserContext.cookies"]);
function isFrameSnapshot(event) {
  const { type, snapshot } = event ?? {};
  return type === "frame-snapshot" && typeof snapshot === "object" && snapshot !== null;
}
function snapshotOf3(event) {
  if (!isFrameSnapshot(event)) {
    return null;
  }
  const { frameId, html } = event.snapshot;
  return { frameId: typeof frameId === "string" ? frameId : "", html };
}
function withHtml(event, html) {
  return isFrameSnapshot(event) ? { ...event, snapshot: { ...event.snapshot, html } } : event;
}

// ../../packages/browser/src/trace/stylesheets.ts
var CSS_FILE = /^resources\/[^/]+\.css$/;
function stylesheetsOf(event) {
  const { type, snapshot } = event ?? {};
  if (snapshot === undefined || snapshot === null) {
    return [];
  }
  const files = type === "resource-snapshot" && snapshot._resourceType === "stylesheet" ? [snapshot.response?.content?._file] : type === "frame-snapshot" ? overrideFiles(snapshot.resourceOverrides) : [];
  return files.filter((file) => typeof file === "string" && CSS_FILE.test(file));
}
function overrideFiles(overrides) {
  return Array.isArray(overrides) ? overrides.map((override) => override?.file) : [];
}

// ../../packages/browser/src/trace/zip.ts
import { crc32, deflateRawSync, inflateRawSync } from "node:zlib";
var ZIP_LIMITS = {
  maxEntries: 65000,
  maxEntryBytes: 512 * 1024 * 1024,
  maxTotalBytes: 2 * 1024 * 1024 * 1024
};

class ZipError extends Error {
  name = "ZipError";
}
var EOCD = 101010256;
var CENTRAL = 33639248;
var LOCAL = 67324752;
var ZIP64_LOCATOR = 117853008;
var UTF8_FLAG = 2048;
var MAX_U32 = 4294967295;
function readZip(zip) {
  const end = findEnd(zip);
  const count = zip.readUInt16LE(end + 10);
  let cursor = zip.readUInt32LE(end + 16);
  const entries = [];
  let total = 0;
  for (let i = 0;i < count; i += 1) {
    const { entry, next } = readCentral(zip, cursor);
    total += entry.data.length;
    if (total > ZIP_LIMITS.maxTotalBytes) {
      throw new ZipError("archive too large when unpacked");
    }
    entries.push(entry);
    cursor = next;
  }
  return entries;
}
function findEnd(zip) {
  const floor = Math.max(0, zip.length - 22 - 65535);
  for (let at = zip.length - 22;at >= floor; at -= 1) {
    if (zip.readUInt32LE(at) !== EOCD) {
      continue;
    }
    const sameDisk = zip.readUInt16LE(at + 4) === 0 && zip.readUInt16LE(at + 6) === 0;
    const count = zip.readUInt16LE(at + 10);
    const zip64 = at >= 20 && zip.readUInt32LE(at - 20) === ZIP64_LOCATOR;
    if (!sameDisk || zip64 || count === 65535 || zip.readUInt16LE(at + 8) !== count) {
      throw new ZipError("multi-disk or zip64 archives are refused");
    }
    if (count > ZIP_LIMITS.maxEntries) {
      throw new ZipError("too many entries");
    }
    return at;
  }
  throw new ZipError("no end of central directory");
}
function readCentral(zip, at) {
  need2(zip, at, 46);
  if (zip.readUInt32LE(at) !== CENTRAL) {
    throw new ZipError("bad central directory entry");
  }
  const flags = zip.readUInt16LE(at + 8);
  const method = zip.readUInt16LE(at + 10);
  const crc = zip.readUInt32LE(at + 16);
  const packed = zip.readUInt32LE(at + 20);
  const size = zip.readUInt32LE(at + 24);
  const nameLength = zip.readUInt16LE(at + 28);
  const local = zip.readUInt32LE(at + 42);
  if ((flags & 65) !== 0 || method !== 0 && method !== 8) {
    throw new ZipError("encrypted entries and methods other than store and deflate are refused");
  }
  if ([packed, size, local].includes(MAX_U32) || size > ZIP_LIMITS.maxEntryBytes) {
    throw new ZipError("entry too large");
  }
  need2(zip, at + 46, nameLength);
  const rawName = Buffer.from(zip.subarray(at + 46, at + 46 + nameLength));
  const start = dataStart(zip, local);
  need2(zip, start, packed);
  const data = inflate(zip.subarray(start, start + packed), method, size);
  if (data.length !== size || crc32(data) >>> 0 !== crc) {
    throw new ZipError("entry size or CRC mismatch");
  }
  const extra = zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
  const entry = {
    name: rawName.toString((flags & UTF8_FLAG) === 0 ? "latin1" : "utf8"),
    rawName,
    data,
    deflate: method === 8,
    utf8Name: (flags & UTF8_FLAG) !== 0,
    dosTime: zip.readUInt16LE(at + 12),
    dosDate: zip.readUInt16LE(at + 14)
  };
  return { entry, next: at + 46 + nameLength + extra };
}
function dataStart(zip, local) {
  need2(zip, local, 30);
  if (zip.readUInt32LE(local) !== LOCAL) {
    throw new ZipError("bad local header");
  }
  return local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
}
function inflate(packed, method, size) {
  if (method === 0) {
    return Buffer.from(packed);
  }
  try {
    return inflateRawSync(packed, { maxOutputLength: Math.max(size, 1) });
  } catch {
    throw new ZipError("entry does not inflate to its stated size");
  }
}
function need2(zip, at, length) {
  if (at < 0 || at + length > zip.length) {
    throw new ZipError("offset out of range");
  }
}
function writeZip(entries) {
  if (entries.length > ZIP_LIMITS.maxEntries) {
    throw new ZipError("too many entries");
  }
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const entry of entries) {
    const body = entry.deflate ? deflateRawSync(entry.data) : entry.data;
    const fields = headerFields(entry, body.length);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(LOCAL, 0);
    fields.copy(local, 4, 2);
    local.writeUInt16LE(0, 28);
    chunks.push(local, entry.rawName, body);
    const record = Buffer.alloc(46);
    record.writeUInt32LE(CENTRAL, 0);
    fields.copy(record, 4);
    record.writeUInt32LE(offset, 42);
    central.push(record, entry.rawName);
    offset += 30 + entry.rawName.length + body.length;
    if (offset > MAX_U32) {
      throw new ZipError("archive too large for a non-zip64 zip");
    }
  }
  const centralSize = central.reduce((sum, chunk) => sum + chunk.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(EOCD, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return [...chunks, ...central, end];
}
function headerFields(entry, packed) {
  const f = Buffer.alloc(26);
  f.writeUInt16LE(20, 0);
  f.writeUInt16LE(20, 2);
  f.writeUInt16LE(entry.utf8Name ? UTF8_FLAG : 0, 4);
  f.writeUInt16LE(entry.deflate ? 8 : 0, 6);
  f.writeUInt16LE(entry.dosTime, 8);
  f.writeUInt16LE(entry.dosDate, 10);
  f.writeUInt32LE(crc32(entry.data) >>> 0, 12);
  f.writeUInt32LE(packed, 16);
  f.writeUInt32LE(entry.data.length, 20);
  f.writeUInt16LE(entry.rawName.length, 24);
  return f;
}

// ../../packages/browser/src/trace/scrub.ts
var KEPT_HEADERS = new Set([
  "accept",
  "accept-encoding",
  "accept-language",
  "cache-control",
  "content-encoding",
  "content-length",
  "content-type",
  "date",
  "etag",
  "expires",
  "last-modified",
  "pragma",
  "user-agent",
  "vary"
]);
var DROPPED_KEYS = new Set([
  "postdata",
  "storagestate",
  "httpcredentials",
  "extrahttpheaders",
  "cookie",
  "set-cookie",
  "authorization",
  "proxy-authorization"
]);
var utf82 = new TextDecoder("utf-8", { fatal: true });
var LOG_ENTRY = /^[\w.-]+\.(?:trace|network|stacks)$/;
var EVENT_LOG = /\.(?:trace|network)$/;
async function scrubTrace(inputPath, outputPath, redactor) {
  const { size } = await stat2(inputPath);
  if (size > LIMITS.artifactMaxBytes.trace) {
    throw new ZipError("trace too large");
  }
  const raw = readZip(await readFile(inputPath));
  const logs = raw.filter((entry) => LOG_ENTRY.test(entry.name)).map((e) => scrubLog(e, redactor));
  const stylesheets = new Set(logs.flatMap((log) => log.stylesheets));
  const entries = [
    ...logs.flatMap((log) => log.entry ?? []),
    ...raw.filter((e) => stylesheets.has(e.name)).flatMap((e) => scrubText(e, redactor) ?? [])
  ];
  const file = await open2(outputPath, "w", 384);
  try {
    for (const chunk of writeZip(entries)) {
      await file.write(chunk);
    }
  } finally {
    await file.close();
  }
}
function scrubLog(entry, redactor) {
  if (!EVENT_LOG.test(entry.name)) {
    return { entry: scrubText(entry, redactor), stylesheets: [] };
  }
  const text = textOf(entry);
  if (text === null) {
    return { entry: null, stylesheets: [] };
  }
  const { lines, stylesheets } = scrubEventLines(text, redactor);
  return { entry: { ...entry, data: Buffer.from(lines, "utf8") }, stylesheets };
}
function scrubText(entry, redactor) {
  const text = textOf(entry);
  if (text === null) {
    return null;
  }
  const redacted = cutBase64Runs(redactor.redact(text).replace(DATA_URL_IN_TEXT, NO_DATA));
  return redactor.looseMatches(redacted).length > 0 ? null : { ...entry, data: Buffer.from(redacted, "utf8") };
}
function textOf(entry) {
  let text;
  try {
    text = utf82.decode(entry.data);
  } catch {
    return null;
  }
  return text.includes("\x00") ? null : text;
}
function scrubEventLines(text, redactor) {
  const filter = new EventFilter(redactor);
  const out = [];
  const stylesheets = [];
  for (const line of text.split(`
`)) {
    if (line.trim() === "") {
      continue;
    }
    let parsed;
    try {
      parsed = JSON.parse(line);
    } catch {
      filter.lost();
      continue;
    }
    const kept = filter.kept(scrubValue(parsed, 0, redactor));
    if (kept !== null) {
      out.push(JSON.stringify(kept));
      stylesheets.push(...stylesheetsOf(kept));
    }
  }
  return { lines: out.length === 0 ? "" : `${out.join(`
`)}
`, stylesheets };
}
var APP_VALUE_KEYS = new Set(["args", "arg", "result", "value"]);
function scrubNumber(value, redactor) {
  const text = String(value);
  const redacted = redactor.redact(text);
  return redacted === text ? value : redacted;
}
function scrubLeaf(value, redactor, app) {
  if (typeof value === "string") {
    return cutBase64Runs(redactor.redact(value).replace(DATA_URL_IN_VALUE, NO_DATA));
  }
  return app && typeof value === "number" ? scrubNumber(value, redactor) : value;
}
function scrubValue(value, depth, redactor, app = false) {
  if (depth > MAX_DEPTH2) {
    return null;
  }
  if (Array.isArray(value)) {
    return value.map((item) => scrubValue(item, depth + 1, redactor, app));
  }
  if (value === null || typeof value !== "object") {
    return scrubLeaf(value, redactor, app);
  }
  const out = {};
  for (const [key, inner] of Object.entries(value)) {
    const lower = key.toLowerCase();
    if (DROPPED_KEYS.has(lower)) {
      continue;
    }
    const kept = dropHeaders(lower, inner);
    out[redactor.redact(key)] = lower === "cookies" ? [] : scrubValue(kept, depth + 1, redactor, app || APP_VALUE_KEYS.has(lower));
  }
  return out;
}
function dropHeaders(key, value) {
  if (key !== "headers" || !Array.isArray(value)) {
    return value;
  }
  return value.filter((header) => {
    const name = header?.name;
    return typeof name === "string" && KEPT_HEADERS.has(name.toLowerCase());
  });
}

// ../../packages/browser/src/session/recording.ts
var TRACE_OPTIONS = { screenshots: false, snapshots: true };

class Recording {
  context;
  page;
  open = null;
  storage;
  constructor(context, page) {
    this.context = context;
    this.page = page;
    this.storage = new StorageReader(context);
  }
  static async start(input) {
    const context = await openContext(input);
    await context.tracing.start(TRACE_OPTIONS);
    const page = await context.newPage();
    return new Recording(context, page);
  }
  async mark(phase, featureKey) {
    if (phase === "start") {
      if (this.open !== null) {
        throw new CommandError("bad_command", `feature ${this.open.featureKey} is still open`);
      }
      const label = `cyclops:${featureKey}`;
      await this.context.tracing.group(label);
      this.open = { featureKey, label, startedAt: Date.now() };
      return null;
    }
    const open = this.open;
    if (open?.featureKey !== featureKey) {
      throw new CommandError("bad_command", `feature ${featureKey} is not open`);
    }
    await this.context.tracing.groupEnd();
    this.open = null;
    const endedAt = Math.max(Date.now(), open.startedAt);
    return {
      featureKey,
      startedAt: new Date(open.startedAt).toISOString(),
      endedAt: new Date(endedAt).toISOString(),
      traceActionIdStart: open.label,
      traceActionIdEnd: open.label
    };
  }
  async stop(path) {
    if (this.open !== null) {
      await this.context.tracing.groupEnd();
      this.open = null;
    }
    await this.context.tracing.stop({ path });
  }
}
async function scrubRecording({ raw, path, name }, redactor) {
  try {
    await scrubTrace(raw, path, redactor);
  } finally {
    await rm(raw, { force: true });
  }
  return buildManifest([{ name, kind: "trace", contentType: "application/zip", path }]);
}

// ../../packages/browser/src/session/run-test.ts
import { randomBytes } from "node:crypto";

// ../../packages/browser/src/session/app-answers.ts
import { setTimeout as sleep2 } from "node:timers/promises";
import { errors as errors4 } from "playwright-core";

// ../../packages/browser/src/session/test-stopped.ts
class TestStoppedError extends Error {
  code;
  name = "TestStoppedError";
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
function stopOf(error, failed) {
  if (error instanceof TestStoppedError) {
    return { code: error.code, message: error.message };
  }
  const failure = failed(error);
  return isProxyError(error) ? { ...failure, code: "proxy_broken" } : failure;
}

// ../../packages/browser/src/session/app-answers.ts
var ANSWER_TIMEOUT_MS = 30000;
var AGAIN_MS = 3000;
async function assertAppAnswers(app) {
  if (!await answers(app)) {
    await sleep2(AGAIN_MS);
    if (!await answers(app)) {
      throw new TestStoppedError("app_unreachable", "the app stopped answering");
    }
  }
}
async function answers({ browser, guard, url }) {
  const context = await openContext({ browser, guard, storageState: null });
  try {
    const page = await context.newPage();
    const answered = watchAnswers(page, url);
    await page.goto(url, { waitUntil: "commit", timeout: ANSWER_TIMEOUT_MS }).catch(notAnswered);
    return answered();
  } finally {
    await context.close();
  }
}
function watchAnswers(page, url) {
  const own = hostKeyOf(url);
  let count = 0;
  page.on("response", (response) => {
    if (hostKeyOf(response.url()) === own && !isGatewayError(response.status())) {
      count += 1;
    }
  });
  return () => count > 0;
}
function notAnswered(error) {
  if (isProxyError(error)) {
    throw new TestStoppedError("proxy_broken", "the step’s own proxy is gone");
  }
  if (!isNetworkError(error) && !(error instanceof errors4.TimeoutError)) {
    throw error;
  }
}

// ../../packages/browser/src/session/page-crash.ts
var BY_ITSELF = new Set(["crashed", "oom"]);
var STATUS_WAIT_MS = 5000;
var CRASH_WAIT_MS = 500;

class CrashWatch {
  isCrashed = false;
  crash = Promise.withResolvers();
  status = Promise.withResolvers();
  static async start(page) {
    const watch = new CrashWatch;
    page.on("crash", () => {
      watch.isCrashed = true;
      watch.crash.resolve(undefined);
    });
    await watch.follow(page).catch(() => {
      return;
    });
    return watch;
  }
  async follow(page) {
    const context = page.context();
    const own = await context.newCDPSession(page);
    const { targetInfo } = await own.send("Target.getTargetInfo");
    await own.detach();
    const cdp = await context.browser()?.newBrowserCDPSession();
    context.once("close", () => {
      cdp?.detach().catch(() => {
        return;
      });
    });
    cdp?.on("Target.targetCrashed", ({ targetId, status }) => {
      if (targetId === targetInfo.targetId) {
        this.status.resolve(status);
      }
    });
    await cdp?.send("Target.setDiscoverTargets", { discover: true });
  }
  async crashedByItself(failed) {
    if (failed) {
      await withTimeout(this.crash.promise, CRASH_WAIT_MS).catch(() => {
        return;
      });
    }
    if (!this.isCrashed) {
      return false;
    }
    const status = await withTimeout(this.status.promise, STATUS_WAIT_MS).catch(() => "unknown");
    if (BY_ITSELF.has(status)) {
      return true;
    }
    throw new TestStoppedError("browser_error", `the page’s process ended from outside: ${status}`);
  }
}

// ../../packages/browser/src/session/test-steps.ts
import { setTimeout as sleep3 } from "node:timers/promises";
var WAIT_MS = 1e4;
var POLL_MS = 100;
var READ_TIMEOUT_MS = 1000;
var GONE_FOR_MS = 500;
var LOAD_TIMEOUT_MS = 5000;
function withUnique(step, unique) {
  return mapStrings(step, (text) => fillUnique(text, unique));
}
function mapStrings(value, change) {
  if (typeof value === "string") {
    return change(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => mapStrings(item, change));
  }
  return typeof value === "object" && value !== null ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mapStrings(v, change)])) : value;
}
function locate(page, locator) {
  const { within } = locator;
  const scope = within === undefined ? page : page.getByRole(ariaRole(within.role)).filter({ hasText: within.text });
  return locator.by === "role" ? scope.getByRole(ariaRole(locator.role), { name: locator.name, exact: true }) : scope.getByText(locator.text).filter({ visible: true });
}
var ariaRole = (role) => role;
async function findOne(page, locator) {
  const target = locate(page, locator);
  const missing = await waitFor(() => exactlyOne(target));
  const line = locator.by === "role" ? `- ${locator.role} ${JSON.stringify(locator.name)}` : "";
  return missing ?? { target, line };
}
function awaitCheck(page, step) {
  return waitFor(() => step.kind === "expect_hidden" ? staysHidden(page, step) : checkNow(page, step));
}
async function staysHidden(page, step) {
  const failure = await checkNow(page, step);
  if (failure !== null) {
    return failure;
  }
  await sleep3(GONE_FOR_MS);
  await page.waitForLoadState("load", { timeout: LOAD_TIMEOUT_MS }).catch(() => {
    return;
  });
  return checkNow(page, step);
}
async function checkNow(page, step) {
  if (step.kind === "expect_url") {
    return isPageMatch(page.url(), step.pathPrefix) ? null : "wrong_page";
  }
  const target = locate(page, step.locator);
  switch (step.kind) {
    case "expect_visible":
      return await target.count() > 0 ? null : "not_found";
    case "expect_hidden":
      return await target.count() === 0 ? null : "still_visible";
    case "expect_text":
      return checkText(target, step.text);
    case "expect_value":
      return checkValue(target, step.value);
  }
}
async function checkText(target, wanted) {
  const text = await target.textContent({ timeout: READ_TIMEOUT_MS }).catch(() => null) ?? "";
  const holds = squeezed(text).includes(squeezed(wanted));
  return await exactlyOne(target) ?? (holds ? null : "wrong_text");
}
async function checkValue(target, wanted) {
  const value = await target.inputValue({ timeout: READ_TIMEOUT_MS }).catch(() => null);
  const holds = value === wanted || await chosenLabel(target) === squeezed(wanted);
  return await exactlyOne(target) ?? (holds ? null : "wrong_value");
}
async function chosenLabel(target) {
  const labels = await target.locator("option:checked").allTextContents().catch(() => []);
  const [label] = labels;
  return label === undefined || labels.length > 1 ? null : squeezed(label);
}
var squeezed = (text) => text.replace(/\s+/g, " ").trim();
async function exactlyOne(target) {
  const count = await target.count();
  if (count === 1) {
    return null;
  }
  return count === 0 ? "not_found" : "ambiguous";
}
async function waitFor(check) {
  const until = Date.now() + WAIT_MS;
  for (;; ) {
    const failure = await check();
    if (failure === null || Date.now() >= until) {
      return failure;
    }
    await sleep3(POLL_MS);
  }
}

// ../../packages/browser/src/session/time-budget.ts
class TimeBudget {
  left;
  constructor(left) {
    this.left = left;
  }
  async spend(work) {
    const startedAt = Date.now();
    try {
      return await withTimeout(work(), Math.max(0, this.left));
    } finally {
      this.left -= Date.now() - startedAt;
    }
  }
}

// ../../packages/browser/src/session/run-test.ts
async function runTest(deps, steps, attempts) {
  const done = [];
  while (done.length < attempts) {
    const result = await attempt(deps, steps);
    done.push(result);
    if (result.failure !== null) {
      break;
    }
  }
  return done;
}
async function attempt(deps, steps) {
  const startedAt = Date.now();
  const context = await deps.open();
  const at = { step: 0 };
  try {
    const ctx = { ...deps, page: await context.newPage() };
    const crash = await CrashWatch.start(ctx.page);
    const unique = randomBytes(4).toString("hex");
    const ended = await runSteps(ctx, steps.map((step) => withUnique(step, unique)), at).catch((error) => ({ error }));
    const durationMs = Date.now() - startedAt;
    const hasCrashed = await crash.crashedByItself(ended !== null);
    const failed = hasCrashed ? "page_crashed" : reasonOfEnd(ended);
    if (failed === null) {
      return { durationMs, failure: null };
    }
    if (isSignedOut(ctx.page.url(), deps.loginPath, steps)) {
      const message = "the app sent the test to its login page: the session is over";
      throw new TestStoppedError("signed_out", message);
    }
    await assertAppAnswers(deps.app);
    return { durationMs, failure: { step: at.step, reason: failed } };
  } finally {
    await context.close();
  }
}
async function runSteps(ctx, steps, watch) {
  const budget = new TimeBudget(LIMITS.testAttemptMaxMs);
  const lastAction = steps.findLastIndex((step) => !isCheckStep(step));
  let provedNothing = false;
  for (const [index, step] of steps.entries()) {
    watch.step = index;
    if (index === lastAction) {
      provedNothing = await budget.spend(() => provesNothing(ctx, step, steps.slice(index + 1)));
    }
    const failure = await budget.spend(() => runStep(ctx, step, watch));
    if (failure !== null) {
      return failure;
    }
    await watch.passed?.();
  }
  if (provedNothing) {
    watch.step = lastAction;
    return "already_true";
  }
  return null;
}
async function provesNothing(ctx, action, rest) {
  if (action.kind === "goto") {
    return false;
  }
  const checks = await Promise.all(rest.filter(isCheckStep).map((step) => checkNow(ctx.page, step)));
  return checks.every((failure) => failure === null);
}
async function runStep(ctx, step, watch) {
  if (isCheckStep(step)) {
    return awaitCheck(ctx.page, step);
  }
  if (step.kind === "goto") {
    await open3(ctx, step.path);
    return null;
  }
  const found = await findOne(ctx.page, step.locator);
  if (typeof found === "string") {
    return found;
  }
  await watch.found?.(ctx.page);
  switch (step.kind) {
    case "click":
      await clickOn(ctx, found);
      break;
    case "fill":
      await fillOn(ctx, found.target, step.value);
      break;
    case "select":
      await selectOn(ctx, found.target, step.values);
      break;
    case "press":
      await pressOn(ctx, step.key, found);
      break;
  }
  await settle2(ctx);
  return null;
}
async function open3(ctx, path) {
  const status = await navigate(ctx, path).catch((error) => {
    throw isNetworkError(error) && !isProxyError(error) ? notAnswered2() : error;
  });
  if (status !== null && isGatewayError(status)) {
    throw notAnswered2();
  }
  await settle2(ctx);
}
var notAnswered2 = () => new TestStoppedError("app_unreachable", "the app did not answer");
function isSignedOut(url, loginPath, steps) {
  const pathOf = (raw) => URL.parse(raw, "http://app")?.pathname ?? null;
  return loginPath !== null && pathOf(url) === loginPath && !steps.some((step) => step.kind === "goto" && pathOf(step.path) === loginPath || step.kind === "expect_url" && pathOf(step.pathPrefix) === loginPath);
}
function reasonOfEnd(ended) {
  return typeof ended === "object" && ended !== null ? reasonOf(ended.error) : ended;
}
function reasonOf(error) {
  if (error instanceof TestStoppedError) {
    throw error;
  }
  if (error instanceof TimedOutError) {
    return "timed_out";
  }
  if (!(error instanceof CommandError)) {
    return "not_usable";
  }
  return error.code === "destructive_action" || error.code === "secret_in_argument" ? error.code : "navigation_failed";
}

// ../../packages/browser/src/session/runner-parts.ts
import { chromium } from "playwright-core";

// ../../packages/browser/src/session/url-policy.ts
class UrlPolicy {
  ownOrigin;
  allowed;
  constructor(allowed, ownOrigin) {
    this.ownOrigin = ownOrigin;
    this.allowed = new Set(allowed);
  }
  allows(url) {
    const key = hostKeyOf(url);
    return key !== null && this.allowed.has(key);
  }
  resolve(raw, current) {
    const base = this.allows(current) ? current : this.ownOrigin;
    let url;
    try {
      url = new URL(raw, base);
    } catch {
      return null;
    }
    return this.allows(url.href) ? url.href : null;
  }
  frameViolation(page) {
    for (const frame of page.frames()) {
      const url = frame.url();
      if (!this.frameAllowed(url, frame.parentFrame() === null)) {
        return placeOf(url);
      }
    }
    return null;
  }
  frameAllowed(url, main) {
    const lower = url.toLowerCase();
    if (lower.startsWith("http:") || lower.startsWith("https:")) {
      return this.allows(url);
    }
    if (lower.startsWith("blob:")) {
      return this.allows(url.slice("blob:".length));
    }
    if (/^about:blank(?:[?#]|$)/.test(lower) || lower.startsWith("chrome-error://chromewebdata/")) {
      return true;
    }
    return !main && (lower === "" || lower === "about:srcdoc" || lower.startsWith("data:"));
  }
}
function placeOf(url) {
  const inner = url.toLowerCase().startsWith("blob:") ? url.slice("blob:".length) : url;
  return hostKeyOf(inner) ?? /^[a-z][a-z\d+.-]*:/i.exec(url)?.[0].toLowerCase() ?? "a URL";
}

// ../../packages/browser/src/session/runner-parts.ts
async function openParts(options, onBlocked) {
  const allowed = new Set(options.allowedHosts);
  const pins = new Map([...options.pins].filter(([key]) => allowed.has(key)));
  const policy = new UrlPolicy([...pins.keys()], new URL(options.url).origin);
  if (!policy.allows(options.url)) {
    throw new Error("the url’s own host is not pinned and allowed");
  }
  const proxy = await startEgressProxy({ pins, onBlocked });
  const { env, executablePath } = options;
  const launch = { proxyPort: proxy.port, env };
  try {
    const browser = await chromium.launch(chromiumLaunchOptions(executablePath === undefined ? launch : { ...launch, executablePath }));
    return { options, browser, proxy, policy };
  } catch (error) {
    await proxy.close();
    throw error;
  }
}

// ../../packages/browser/src/session/charge.ts
class Charge {
  costs = new Map;
  pinned = new Set;
  holders = new Map;
  current = new Map;
  total;
  constructor(base) {
    this.total = base;
  }
  get chars() {
    return this.total;
  }
  joined(value, chars) {
    this.costs.set(value, chars);
  }
  pin(values) {
    for (const value of values) {
      this.change(value, () => this.pinned.add(value));
    }
  }
  scope(scope, places) {
    const known = this.current.get(scope) ?? new Map;
    this.current.set(scope, known);
    for (const key of [...known.keys()]) {
      if (!places.has(key)) {
        this.place(known, scope, key, []);
      }
    }
    for (const [key, values] of places) {
      this.place(known, scope, key, values);
    }
  }
  place(known, scope, key, values) {
    const id = JSON.stringify([scope, key]);
    const now = new Set(values.filter((value) => this.costs.has(value)));
    for (const value of known.get(key) ?? []) {
      if (!now.has(value)) {
        this.change(value, () => this.holders.get(value)?.delete(id));
      }
    }
    if (now.size === 0) {
      known.delete(key);
    } else {
      known.set(key, now);
    }
    for (const value of now) {
      this.change(value, () => this.holdersOf(value).add(id));
    }
  }
  change(value, edit) {
    const cost = this.costs.get(value);
    if (cost === undefined) {
      return;
    }
    const was = this.costing(value);
    edit();
    const is = this.costing(value);
    if (was !== is) {
      this.total += is ? cost : -cost;
    }
  }
  costing(value) {
    return this.pinned.has(value) || (this.holders.get(value)?.size ?? 0) > 0;
  }
  holdersOf(value) {
    const held = this.holders.get(value) ?? new Set;
    this.holders.set(value, held);
    return held;
  }
}

// ../../packages/browser/src/session/secret-set.ts
var MAX_SESSION_VALUES = 50000;
var MAX_SESSION_CHARS = 60000000;
var MAX_KEPT_CHARS = 4 * MAX_SESSION_CHARS;

class SecretSetBroken extends Error {
}

class SecretSet {
  needles = new NeedleSet;
  view;
  counters = new Map;
  charge;
  broken = null;
  constructor(secrets) {
    this.needles.add(secrets);
    this.view = redactorOver(this.needles);
    this.charge = new Charge(this.needles.chars);
  }
  failure() {
    return this.broken;
  }
  get redactor() {
    this.check();
    return this.view;
  }
  addValues(values, base) {
    return this.guarded(() => {
      const added = this.join(values, base);
      this.charge.pin(values);
      this.checkCharge();
      return added;
    });
  }
  addSession(reads) {
    return this.guarded(() => reads.flatMap((read) => {
      const added = this.join(read.values, "SESSION_VALUE");
      const placed = new Set;
      for (const [scope, places] of read.stored) {
        this.charge.scope(scope, places);
        [...places.values()].flat().forEach((value) => placed.add(value));
      }
      this.charge.pin(read.values.filter((value) => !placed.has(value)));
      this.checkCharge();
      return added;
    }));
  }
  guarded(add) {
    this.check();
    try {
      return add();
    } catch (error) {
      this.broken = error instanceof SecretSetBroken ? error : new SecretSetBroken("the secret set could not take the session’s values");
      throw this.broken;
    }
  }
  join(values, base) {
    const added = [...new Set(values)].filter((value) => value !== "" && !this.needles.holds(value));
    for (const value of added) {
      if (this.needles.size >= MAX_SESSION_VALUES) {
        throw new SecretSetBroken(`the session's storage has held more than ${String(MAX_SESSION_VALUES)} values ` + "worth redacting");
      }
      const before = this.needles.chars;
      this.needles.add({ [this.nextName(base)]: value });
      this.charge.joined(value, this.needles.chars - before);
      if (this.needles.chars > MAX_KEPT_CHARS) {
        throw new SecretSetBroken(`the session's storage has held values too large to keep together (over ` + `${String(MAX_KEPT_CHARS)} characters in all their forms, every version counted)`);
      }
    }
    return added;
  }
  checkCharge() {
    if (this.charge.chars > MAX_SESSION_CHARS) {
      throw new SecretSetBroken(`the session's storage has held values too large to redact together (over ` + `${String(MAX_SESSION_CHARS)} characters in all their forms)`);
    }
  }
  breakOnDepth() {
    this.broken ??= new SecretSetBroken("a stored value is nested too deep to read");
  }
  nextName(base) {
    let n = this.counters.get(base) ?? 1;
    let name = n === 1 ? base : `${base}_${String(n)}`;
    while (this.needles.named(name)) {
      n += 1;
      name = `${base}_${String(n)}`;
    }
    this.counters.set(base, n + 1);
    return name;
  }
  check() {
    if (this.broken !== null) {
      throw this.broken;
    }
  }
}

// ../../packages/browser/src/session/suite-tests.ts
import { rm as rm3 } from "node:fs/promises";
import { join as join3 } from "node:path";

// ../../packages/browser/src/session/login-page.ts
var NAVIGATION_TIMEOUT_MS3 = 30000;
var REDIRECT_TIMEOUT_MS = 5000;
var LOOK_TIMEOUT_MS = 2000;
async function isLoginPage(page, loginUrl) {
  if (pathOf(page.url()) !== pathOf(loginUrl)) {
    return false;
  }
  const form = page.locator(PASSWORD).first().isVisible();
  return withTimeout(form, LOOK_TIMEOUT_MS).catch(() => false);
}
async function isSessionRefused(browser, guard, { state, loginUrl, landing }) {
  const context = await openContext({ browser, guard, storageState: state });
  try {
    const page = await context.newPage();
    await page.goto(landing, { timeout: NAVIGATION_TIMEOUT_MS3 }).catch(() => {
      return;
    });
    const form = page.locator(PASSWORD).first();
    await form.waitFor({ state: "visible", timeout: REDIRECT_TIMEOUT_MS }).catch(() => {
      return;
    });
    return await isLoginPage(page, loginUrl);
  } finally {
    await context.close();
  }
}
var pathOf = (url) => URL.parse(url)?.pathname.replace(/(?<=.)\/$/, "");

// ../../packages/browser/src/session/suite-attempt.ts
import { rm as rm2 } from "node:fs/promises";

// ../../packages/browser/src/session/attempt-secrets.ts
var READS_MS = 60000;

class AttemptSecrets {
  storage;
  set;
  whole = true;
  time = new TimeBudget(READS_MS);
  constructor(storage, set) {
    this.storage = storage;
    this.set = set;
  }
  async read() {
    if (!this.whole) {
      return;
    }
    try {
      this.set.addSession([sessionValues(await this.time.spend(() => this.storage.read()))]);
    } catch {
      this.whole = false;
    }
  }
  get redactor() {
    return this.whole ? this.set.redactor : null;
  }
}

// ../../packages/browser/src/session/touched-log.ts
var ENDPOINT_KINDS = new Set(["document", "xhr", "fetch", "eventsource"]);
var METHOD = /^[A-Z]{1,16}$/;
var MAX_SEEN = 2000;
var MAX_PATH = 2000;

class TouchedLog {
  ownHost;
  pages = new Set;
  endpoints = new Map;
  truncated = false;
  constructor(context, page, ownHost) {
    this.ownHost = ownHost;
    page.on("framenavigated", (frame) => {
      if (frame === page.mainFrame()) {
        this.sawPage(frame.url());
      }
    });
    context.on("request", (request) => {
      if (ENDPOINT_KINDS.has(request.resourceType())) {
        this.sawRequest(request.method().toUpperCase(), request.url());
      }
    });
  }
  seen() {
    return {
      pages: [...this.pages],
      endpoints: [...this.endpoints.values()],
      truncated: this.truncated
    };
  }
  sawPage(url) {
    const path = this.ownPath(url);
    if (path !== null && this.hasRoom(this.pages, path)) {
      this.pages.add(path);
    }
  }
  sawRequest(method, url) {
    const path = this.ownPath(url);
    if (path === null) {
      return;
    }
    const key = `${method} ${path}`;
    if (!METHOD.test(method)) {
      this.truncated = true;
    } else if (this.hasRoom(this.endpoints, key)) {
      this.endpoints.set(key, { method, path });
    }
  }
  ownPath(url) {
    if (hostKeyOf(url) !== this.ownHost) {
      return null;
    }
    const path = new URL(url).pathname;
    if (path.length > MAX_PATH) {
      this.truncated = true;
      return null;
    }
    return path;
  }
  hasRoom(known, key) {
    const room = known.size < MAX_SEEN || known.has(key);
    this.truncated ||= !room;
    return room;
  }
}

// ../../packages/browser/src/session/suite-attempt.ts
var STOP_TIMEOUT_MS = 30000;
var UNKNOWN = { pages: [], endpoints: [], truncated: true };
async function runAttempt(input) {
  const { browser, guard, session } = input;
  const storageState = session?.state ?? null;
  const recording = await Recording.start({ browser, guard, storageState });
  const { context, page } = recording;
  try {
    const secrets = new AttemptSecrets(recording.storage, input.secrets);
    const log = new TouchedLog(context, page, input.ownHost);
    await secrets.read();
    const ran = await runWatched(input, page, secrets);
    if (ran.attempt.failure?.reason === "page_crashed") {
      return { ...ran, recording: null, touched: UNKNOWN };
    }
    const seen = log.seen();
    const recorded = ran.attempt.failure !== null && await stopped(recording, input.raw);
    await secrets.read();
    const { redactor } = secrets;
    if (redactor === null) {
      await rm2(input.raw, { force: true });
    }
    return {
      ...ran,
      recording: recorded ? redactor : null,
      touched: redactor === null ? UNKNOWN : normalizeTouched(seen, (text) => input.redactor.redact(redactor.redact(text)))
    };
  } finally {
    await context.close();
  }
}
async function runWatched({ policy, redactor, session, steps }, page, secrets) {
  const startedAt = Date.now();
  const seen = { letIn: session === null };
  const crash = await CrashWatch.start(page);
  const atLogin = async () => session !== null && await isLoginPage(page, session.loginUrl);
  const watch = {
    step: 0,
    found: async () => {
      seen.letIn ||= !await atLogin();
    },
    passed: () => secrets.read()
  };
  const reason = await runSteps({ policy, redactor, page }, steps, watch).catch((error) => failureOf(error, steps[watch.step]));
  const durationMs = Date.now() - startedAt;
  if (await crash.crashedByItself(reason !== null)) {
    const failure = { step: watch.step, reason: "page_crashed" };
    return { attempt: { durationMs, failure }, signedOut: false };
  }
  const failure = reason === null ? null : { step: watch.step, reason };
  return {
    attempt: { durationMs, failure },
    signedOut: failure !== null && !seen.letIn && await atLogin()
  };
}
function failureOf(error, step) {
  if (error instanceof TestStoppedError) {
    return "navigation_failed";
  }
  const reason = reasonOf(error);
  return reason === "not_usable" && step?.kind === "goto" ? "navigation_failed" : reason;
}
async function stopped(recording, raw) {
  try {
    await withTimeout(recording.stop(raw), STOP_TIMEOUT_MS);
    return true;
  } catch {
    await rm2(raw, { force: true });
    return false;
  }
}

// ../../packages/browser/src/session/suite-tests.ts
var LOGIN_TRIES = 2;
async function runSuiteTest(deps, test) {
  if (test.login !== null && deps.session() === null) {
    await logIn(deps, test.login);
  }
  const done = [];
  const failed = [];
  try {
    for (const [at, unique] of test.unique.entries()) {
      const base = join3(deps.workDir, `${test.testCaseVersionId}-${String(at + 1)}`);
      const raw = `${base}-raw.zip`;
      const steps = test.steps.map((step) => withUnique(step, unique));
      const outcome = await attemptSignedIn(deps, test.login, { steps, raw });
      done.push(outcome);
      if (outcome.attempt.failure === null) {
        break;
      }
      if (outcome.recording !== null) {
        const name = testTraceName(test.testCaseVersionId, at + 1);
        failed.push({ raw, path: `${base}.zip`, name, redactor: outcome.recording });
      }
    }
    const { manifest, files } = await lastRecording(failed);
    return {
      attempts: done.map(({ attempt }) => attempt),
      touched: touchedBy(done),
      manifest,
      files
    };
  } finally {
    await Promise.all(failed.map(({ raw }) => rm3(raw, { force: true })));
  }
}
async function attemptSignedIn(deps, login, attempt) {
  const first = await attemptOnce(deps, attempt);
  if (!first.signedOut || login === null) {
    return first;
  }
  await rm3(attempt.raw, { force: true });
  await logIn(deps, login);
  const second = await attemptOnce(deps, attempt);
  const session = deps.session();
  if (second.signedOut && session !== null && await isSessionRefused(deps.browser, deps.guard, session)) {
    await rm3(attempt.raw, { force: true });
    throw new TestStoppedError("signed_out", "the app asked for a login again, right after a second one");
  }
  return second;
}
async function attemptOnce(deps, { steps, raw }) {
  const { browser, guard, policy, ownHost, redactor } = deps;
  const outcome = await runAttempt({
    ...{ browser, guard, policy, ownHost, redactor, steps, raw },
    session: deps.session(),
    secrets: deps.secrets()
  });
  if (outcome.attempt.failure !== null) {
    await assertAppAnswers(deps).catch(async (error) => {
      await rm3(raw, { force: true });
      throw error;
    });
  }
  return outcome;
}
async function logIn(deps, input) {
  let reason = "";
  for (let tried = 0;tried < LOGIN_TRIES; tried += 1) {
    const result = await deps.logIn(input);
    if (result.ok) {
      return;
    }
    reason = result.reason;
    await assertAppAnswers(deps);
  }
  throw new TestStoppedError("login_failed", reason);
}
async function lastRecording(failed) {
  for (const { redactor, ...recording } of failed.toReversed()) {
    try {
      return await scrubRecording(recording, redactor);
    } catch {
      await rm3(recording.path, { force: true }).catch(() => {
        return;
      });
    }
  }
  return { manifest: [], files: {} };
}
function touchedBy(done) {
  return normalizeTouched({
    pages: done.flatMap(({ touched }) => touched.pages),
    endpoints: done.flatMap(({ touched }) => touched.endpoints),
    truncated: done.some(({ touched }) => touched.truncated)
  });
}

// ../../packages/browser/src/session/test-recordings.ts
import { rm as rm4 } from "node:fs/promises";
class TestRecordings {
  paths = new Map;
  get files() {
    return Object.fromEntries(this.paths);
  }
  async keep(files) {
    for (const [name, path] of Object.entries(files)) {
      this.paths.set(name, path);
    }
    for (const [name, path] of this.paths) {
      if (this.paths.size <= LIMITS.testRecordingsPerRun) {
        return;
      }
      this.paths.delete(name);
      await rm4(path, { force: true });
    }
  }
}

// ../../packages/browser/src/session/suite-runner.ts
class SuiteRunner {
  input;
  session = null;
  logins = [];
  recordings = new TestRecordings;
  constructor(input) {
    this.input = input;
  }
  get files() {
    return this.recordings.files;
  }
  loggedIn(session, password, values) {
    this.logins.push({ password, values });
    this.session = session;
  }
  forgetLogin() {
    this.session = null;
  }
  async run(test) {
    try {
      const ran = withTimeout(runSuiteTest(this.deps(), test), LIMITS.suiteTestMaxMs);
      const { files, ...result } = await ran;
      await this.recordings.keep(files);
      return result;
    } catch (error) {
      return { stopped: stopOf(error, this.input.failed) };
    }
  }
  deps() {
    const { parts, guard, logIn, redactor } = this.input;
    const { url, workDir } = parts.options;
    return {
      ...{ browser: parts.browser, policy: parts.policy, guard, logIn, url, workDir },
      ownHost: hostKeyOf(url) ?? "",
      redactor: redactor(),
      session: () => this.session,
      secrets: () => this.attemptSecrets()
    };
  }
  attemptSecrets() {
    const own = new SecretSet(this.input.parts.options.secrets);
    for (const { password, values } of this.logins) {
      own.addValues([password], "LOGIN_PASSWORD");
      own.addSession([values]);
    }
    return own;
  }
}

// ../../packages/browser/src/session/runner-browser.ts
var MAX_LOOKS = 3;
var WITHHELD = "[withheld: the secret set is broken]";
var brokenFailure = (broken) => ({
  code: "session_broken",
  message: `${broken.message}; the session can't continue`
});

class RunnerBrowser {
  parts;
  secrets;
  session = null;
  suite;
  recording = null;
  finished = false;
  recorded = null;
  lastSnapshot = "";
  refs = new Map;
  events = new PageEvents;
  constructor(parts) {
    this.parts = parts;
    this.secrets = new SecretSet(parts.options.secrets);
    this.suite = new SuiteRunner({
      parts,
      guard: this.guard,
      logIn: (input) => this.login(input),
      redactor: () => this.redactor,
      failed: (error) => this.failed(error)
    });
  }
  static async open(options) {
    let sink = () => {
      return;
    };
    const parts = await openParts(options, (blocked) => {
      sink(blocked);
    });
    const runner = new RunnerBrowser(parts);
    sink = (blocked) => {
      runner.blocked(blocked);
    };
    return runner;
  }
  async login(input) {
    if (this.recording !== null) {
      throw new Error("login cannot run while recording");
    }
    try {
      const outcome = await runLogin(this.parts.browser, this.parts.policy, this.guard, input).finally(() => this.secrets.addValues([input.password], "LOGIN_PASSWORD"));
      if (!outcome.ok) {
        const reason = this.redactor.redactCut(outcome.reason, LIMITS.loginReasonMaxChars);
        return { ok: false, reason };
      }
      const { state, landing } = outcome;
      const values = await this.breaking(() => storageValues(state));
      this.secrets.addSession([values]);
      this.session = { state, landing, loginUrl: input.loginUrl };
      this.suite.loggedIn(this.session, input.password, values);
      return { ok: true };
    } catch (error) {
      const broken = this.broken();
      if (broken === null) {
        throw error;
      }
      return { ok: false, reason: broken };
    }
  }
  redact(text) {
    return this.secrets.failure() === null ? this.redactor.redact(text) : WITHHELD;
  }
  broken() {
    const broken = this.secrets.failure();
    return broken === null ? null : brokenFailure(broken).message;
  }
  get artifacts() {
    return this.recorded;
  }
  get files() {
    return { ...this.recorded?.files, ...this.suite.files };
  }
  async execute(command) {
    if (this.finished) {
      return { error: { code: "bad_command", message: "the recording has finished" } };
    }
    const broken = this.secrets.failure();
    if (broken !== null) {
      return { error: brokenFailure(broken) };
    }
    let recording;
    try {
      recording = this.recording ?? await this.startRecording();
    } catch (error) {
      return { error: this.failed(error) };
    }
    try {
      return await this.run(recording, command);
    } catch (error) {
      const page = await this.observe(recording, false).catch(() => null);
      const failure = this.failed(error);
      return page === null ? { error: failure } : { error: failure, page };
    }
  }
  async finishRecording() {
    if (this.recorded !== null) {
      return this.recorded;
    }
    const recording = this.recording;
    if (recording === null || this.finished) {
      throw new Error("nothing has been recorded yet");
    }
    this.finished = true;
    this.recording = null;
    const { workDir } = this.parts.options;
    const raw = join4(workDir, "trace-raw.zip");
    await recording.stop(raw);
    try {
      await this.refreshSecrets(recording).finally(() => recording.context.close());
    } catch (error) {
      await rm5(raw, { force: true });
      throw error;
    }
    const files = { raw, path: join4(workDir, "trace.zip") };
    const name = `${EXPLORE_MANIFEST_PREFIX}trace.zip`;
    this.recorded = await scrubRecording({ ...files, name }, this.redactor);
    return this.recorded;
  }
  async runTest(steps, attempts) {
    if (this.recording !== null) {
      throw new Error("a test cannot run while recording");
    }
    const { browser, policy, options } = this.parts;
    const { session, guard } = this;
    const storageState = session?.state ?? null;
    const loginPath = session === null ? null : new URL(session.loginUrl).pathname;
    const open = () => openContext({ browser, storageState, guard });
    const app = { browser, guard, url: options.url };
    try {
      const deps = { policy, redactor: this.redactor, open, loginPath, app };
      return { attempts: await runTest(deps, steps, attempts) };
    } catch (error) {
      return { stopped: stopOf(error, (caught) => this.failed(caught)) };
    }
  }
  async runSuiteTest(test) {
    if (this.recording !== null) {
      const { context } = this.recording;
      this.recording = null;
      this.finished = true;
      await context.close();
    }
    return this.suite.run(test);
  }
  async close() {
    await this.recording?.context.close().catch(() => {
      return;
    });
    this.recording = null;
    await this.parts.browser.close().catch(() => {
      return;
    });
    await this.parts.proxy.close();
  }
  async startRecording() {
    this.suite.forgetLogin();
    const recording = await Recording.start({
      browser: this.parts.browser,
      storageState: this.session?.state ?? null,
      guard: this.guard
    });
    this.recording = recording;
    this.events.clear();
    this.events.watch(recording.page);
    return recording;
  }
  async run(recording, command) {
    if (command.type === "mark_feature") {
      const clip = await recording.mark(command.phase, command.featureKey);
      return clip === null ? {} : { clip };
    }
    if (command.type !== "snapshot") {
      const { redactor, lastSnapshot, refs } = this;
      const policy = this.parts.policy;
      await runAction({ page: recording.page, redactor, lastSnapshot, refs, policy }, command);
    }
    const screenshot = command.type === "snapshot" && command.screenshot;
    return { page: await this.observe(recording, screenshot) };
  }
  async refreshSecrets(recording) {
    this.secrets.addSession([await this.readSession(recording)]);
  }
  async readSession(recording) {
    const broken = this.secrets.failure();
    if (broken !== null) {
      throw broken;
    }
    return this.breaking(async () => sessionValues(await recording.storage.read()));
  }
  async breaking(read) {
    try {
      return await read();
    } catch (error) {
      if (isNestedTooDeep(error)) {
        this.secrets.breakOnDepth();
      }
      throw error;
    }
  }
  failed(error) {
    const broken = this.secrets.failure();
    return broken === null ? toFailure(error, this.redactor) : brokenFailure(broken);
  }
  get redactor() {
    return this.secrets.redactor;
  }
  guard = (context) => guardContext(context, this.parts.policy.allowed, (blocked) => {
    this.blocked(blocked);
  });
  blocked(blocked) {
    this.events.addBlocked(blocked);
    const host = this.secrets.failure() === null ? this.redactor.redactCut(blocked.host, LIMITS.blockedHostMaxChars) : "";
    this.parts.options.onBlocked?.({ host, via: blocked.via });
  }
  async observe(recording, screenshot) {
    await this.refreshSecrets(recording);
    const step = {
      look: async () => {
        const seen = await observe(recording.page, this.redactor, screenshot);
        this.events.hold();
        return seen;
      },
      read: () => this.readSession(recording)
    };
    for (let look = 1;; look += 1) {
      const { seen, state } = await settledLook(step, this.secrets, look === MAX_LOOKS);
      if (state !== null) {
        this.lastSnapshot = seen.raw;
        this.refs = seen.refs;
        return { ...state, ...this.events.release(this.redactor) };
      }
      if (look === MAX_LOOKS) {
        throw new Error("the session storage kept changing while the page was observed");
      }
    }
  }
}
// src/hosts.ts
async function pinSessionHosts(config, serverHosts, lookup) {
  const hosts = narrowAllowedHosts(config.allowedHosts, serverHosts);
  return { hosts, pins: await pinAllowedHosts(hosts, config.ownHost, lookup) };
}

// src/session-browser.ts
async function openSessionBrowser(input, open = (options) => RunnerBrowser.open(options)) {
  const { config, session } = input;
  const { hosts, pins } = await pinSessionHosts(config, session.allowedHosts);
  const tokens = input.oidcTokens.map((token, at) => [
    `CYCLOPS_OIDC_TOKEN_${String(at + 1)}`,
    token
  ]);
  return open({
    url: config.url,
    allowedHosts: hosts,
    pins,
    env: config.browserEnv,
    workDir: config.workDir,
    executablePath: input.executablePath,
    secrets: {
      ...config.secrets,
      ...Object.fromEntries(tokens),
      CYCLOPS_SESSION: session.sessionToken
    },
    onBlocked: (blocked) => {
      input.log(`blocked a request to ${escapeData(blocked.host)}`);
    }
  });
}
async function logIn2(config, browser) {
  if (config.login === null || config.loginUrl === null) {
    return "this workflow sets no login-url";
  }
  if ("missing" in config.login) {
    return config.login.missing;
  }
  const result = await browser.login({ loginUrl: config.loginUrl, ...config.login });
  return result.ok ? null : result.reason;
}
function suiteLogin({
  login,
  loginUrl
}) {
  if (login === null || loginUrl === null) {
    return null;
  }
  return "missing" in login ? { secret: login.secret } : { loginUrl, ...login };
}

// src/sign-in.ts
class Skip {
  why;
  constructor(why) {
    this.why = why;
  }
}
function skipped(error) {
  if (!(error instanceof StepHttpError)) {
    return null;
  }
  if (error.status === 429 && error.problemType === ProblemType.untrustedRunLimited) {
    return new Skip("Cyclops is busy with untrusted runs for this repository, so it skipped this run " + "(it could not have bound any work).");
  }
  if (error.status === 403 && error.problemType === ProblemType.forkRefused) {
    return new Skip("Cyclops skipped this run: a pull request from a fork can’t run Cyclops (it could not " + "have bound any work).");
  }
  return null;
}
var NOT_SENT = new Set([
  "ECONNREFUSED",
  "ENOTFOUND",
  "EAI_AGAIN",
  "EHOSTUNREACH",
  "ENETUNREACH",
  "UND_ERR_CONNECT_TIMEOUT"
]);
function causeCode(error) {
  const cause = error.cause;
  return cause instanceof Error && "code" in cause && typeof cause.code === "string" ? cause.code : null;
}
var GATEWAY = new Set([502, 504]);
function maybeCommitted(error) {
  if (error instanceof StepHttpError) {
    return GATEWAY.has(error.status);
  }
  if (error instanceof TypeError) {
    return !NOT_SENT.has(causeCode(error) ?? "");
  }
  return error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
}
function unanswered(error) {
  if (!maybeCommitted(error)) {
    return null;
  }
  return new Skip(`Cyclops didn’t answer the sign-in (${failureMessage(error)}) and may have started a ` + "session anyway, so the step skipped this run rather than sign in twice. An exploration " + "waiting for it times out.");
}
async function signInOrSkip(deps) {
  const oidcTokens = [];
  try {
    const answer = await retried(deps, "sign-in", async () => {
      const token = await deps.mint();
      oidcTokens.push(token);
      return deps.api.signIn(token, deps.body).catch((error) => {
        const skip = skipped(error) ?? unanswered(error);
        if (skip === null) {
          throw error;
        }
        return skip;
      });
    });
    return answer instanceof Skip ? { kind: "skipped", why: answer.why } : { kind: "signed_in", session: answer, oidcTokens };
  } catch (error) {
    if (isTransient(error)) {
      return {
        kind: "skipped",
        why: `Cyclops could not be reached (${failureMessage(error)}, ${String(MAX_ATTEMPTS)} ` + "attempts), so it skipped this run. An exploration waiting for it times out."
      };
    }
    throw error;
  }
}

// src/redact-result.ts
var BINARY_KEYS = new Set(["screenshotPng"]);
function redactDeep(value, redact) {
  return walk2(value, redact);
}
function walk2(value, redact) {
  if (typeof value === "string") {
    return redact(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => walk2(item, redact));
  }
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [
      key,
      BINARY_KEYS.has(key) && typeof child === "string" ? child : walk2(child, redact)
    ]));
  }
  return value;
}

// src/upload.ts
import { readFile as readFile2 } from "node:fs/promises";
var ALLOWED_HEADERS = new Set([
  "content-type",
  "content-length",
  "x-goog-content-length-range",
  "x-goog-hash"
]);
async function uploadFiles(fetchFn, files, targets, allowedPrefixes) {
  for (const target of targets) {
    const path = Object.hasOwn(files, target.name) ? files[target.name] : undefined;
    if (path === undefined) {
      return `no recorded file named ${target.name}`;
    }
    const { href, origin } = new URL(target.url);
    if (!allowedPrefixes.some((prefix) => href.startsWith(prefix))) {
      return `upload to ${origin} is not allowed: not where this step keeps its recordings`;
    }
    const bad = Object.keys(target.headers).find((h) => !ALLOWED_HEADERS.has(h.toLowerCase()));
    if (bad !== undefined) {
      return `upload header ${bad} is not allowed`;
    }
    const response = await fetchFn(href, {
      method: "PUT",
      headers: target.headers,
      body: await readFile2(path),
      redirect: "error"
    });
    await response.body?.cancel();
    if (!response.ok) {
      return `upload of ${target.name} failed with HTTP ${String(response.status)}`;
    }
  }
  return null;
}

// src/step-loop.ts
async function firstCommands(deps) {
  while (deps.now() < deps.expiresAt) {
    const envelopes = await reached(deps, "poll", () => deps.api.poll(0, deps.pollTimeoutSeconds));
    if (envelopes.length > 0) {
      return envelopes;
    }
  }
  deps.log("Cyclops session expired");
  return null;
}
async function endedIdle(deps, envelopes) {
  const first = envelopes[0];
  if (first?.command.type !== "end") {
    return null;
  }
  const { reason, run } = first.command;
  deps.suite.ended(run);
  await answerEnd(deps, { seq: first.seq, outcome: "ok" });
  deps.log(`Cyclops finished: ${escapeData(reason)}`);
  return { kind: "ended", reason };
}
async function answerEnd(deps, result) {
  await reached(deps, "result", () => deps.api.postResult(result)).catch((error) => {
    deps.log(`Cyclops could not answer end (${escapeData(failureMessage(error))}); the session is ` + "over anyway");
  });
}
async function runStepLoop(deps, first = [], handled = { after: 0, checking: false, testing: false }) {
  let end = await answerAll(deps, handled, first);
  while (end === null && deps.now() < deps.expiresAt) {
    const envelopes = await reached(deps, "poll", () => deps.api.poll(handled.after, deps.pollTimeoutSeconds));
    end = await answerAll(deps, handled, envelopes);
  }
  if (end !== null) {
    return end;
  }
  deps.log("Cyclops session expired");
  return { kind: "expired" };
}
async function runSession(deps, first) {
  const handled = { after: 0, checking: false, testing: false };
  try {
    return await runStepLoop(deps, first, handled);
  } catch (error) {
    if (!handled.testing) {
      throw error;
    }
    const reason = failureMessage(error);
    const what = handled.checking ? "checking drafted tests" : "early";
    deps.log(`Cyclops stopped ${what} (${escapeData(reason)})`);
    return { kind: "ended", reason };
  }
}
async function answerAll(deps, handled, envelopes) {
  for (const envelope of envelopes) {
    if (envelope.seq <= handled.after) {
      continue;
    }
    handled.after = envelope.seq;
    const result = await toPost(deps, envelope, handled);
    if (envelope.command.type === "run_test" && envelope.command.suite !== undefined) {
      deps.suite.tested(result);
    }
    if (envelope.command.type === "end") {
      deps.suite.ended(envelope.command.run);
      await answerEnd(deps, result);
      const reason = deps.redact(envelope.command.reason);
      deps.log(`Cyclops finished: ${escapeData(reason)}`);
      return { kind: "ended", reason };
    }
    deps.suite.answered(await reached(deps, "result", () => deps.api.postResult(result)));
  }
  return null;
}
async function toPost(deps, envelope, handled) {
  const result = await answer(deps, envelope, handled);
  const broken = deps.browser.broken();
  if (broken === null) {
    return redacted(envelope, result, deps.redact);
  }
  return envelope.command.type === "end" ? { seq: result.seq, outcome: "ok" } : { seq: result.seq, outcome: "error", code: "session_broken", message: broken };
}
function redacted({ command }, result, redact) {
  if (result.outcome === "error") {
    return { ...redactDeep(result, redact), outcome: "error", code: result.code };
  }
  const isSuiteTest = command.type === "run_test" && command.suite !== undefined;
  return isSuiteTest ? result : redactDeep(result, redact);
}
async function answer(deps, { seq, command }, handled) {
  try {
    if (isBrowserRunnerCommand(command)) {
      return await browserCommand(deps, seq, command);
    }
    switch (command.type) {
      case "end":
        return { seq, outcome: "ok" };
      case "login":
        return await login(deps, seq);
      case "finish_recording":
        return { seq, outcome: "ok", manifest: (await deps.browser.finishRecording()).manifest };
      case "upload":
        return await upload(deps, seq, command.targets);
      case "run_test":
        return await runTest2(deps, handled, { seq, command });
    }
  } catch (caught) {
    return error3(seq, "browser_error", failureMessage(caught));
  }
}
async function login(deps, seq) {
  const failure = await deps.login();
  return failure === null ? { seq, outcome: "ok" } : error3(seq, "login_failed", failure);
}
async function runTest2(deps, handled, { seq, command }) {
  handled.testing = true;
  if (command.suite === undefined) {
    return runDraft(deps, handled, { seq, command });
  }
  deps.suite.started();
  return runSuiteTest2(deps, seq, { ...command.suite, steps: command.steps });
}
async function runDraft(deps, handled, { seq, command }) {
  const loggedIn = handled.checking;
  handled.checking = true;
  const { suiteLogin } = deps;
  if (suiteLogin !== null && "secret" in suiteLogin) {
    return error3(seq, "login_secret_missing", suiteLogin.secret);
  }
  if (!loggedIn && deps.loginSet) {
    const result = await login(deps, seq);
    if (result.outcome === "error") {
      return result;
    }
  }
  const answer = await deps.browser.runTest(command.steps, command.attempts);
  return "stopped" in answer ? error3(seq, answer.stopped.code, answer.stopped.message) : { seq, outcome: "ok", attempts: answer.attempts };
}
async function runSuiteTest2(deps, seq, test) {
  const login = deps.suiteLogin;
  if (login !== null && "secret" in login) {
    return error3(seq, "login_secret_missing", login.secret);
  }
  const answer = await deps.browser.runSuiteTest({ ...test, login });
  if ("stopped" in answer) {
    return error3(seq, answer.stopped.code, answer.stopped.message);
  }
  const { attempts, touched, manifest } = answer;
  const recorded = manifest.length === 0 ? {} : { manifest };
  return { seq, outcome: "ok", attempts, touched, ...recorded };
}
async function upload(deps, seq, targets) {
  const { files } = deps.browser;
  const failure = await uploadFiles(deps.fetchFn, files, targets, deps.uploadPrefixes);
  return failure === null ? { seq, outcome: "ok" } : error3(seq, "upload_failed", failure);
}
async function browserCommand(deps, seq, command) {
  const outcome = await deps.browser.execute(command);
  if (!("error" in outcome)) {
    return { seq, outcome: "ok", ...outcome };
  }
  const page = outcome.page === undefined ? {} : { page: outcome.page };
  return { seq, outcome: "error", ...outcome.error, ...page };
}
function error3(seq, code, message) {
  return {
    seq,
    outcome: "error",
    code,
    message: message.slice(0, LIMITS.runnerErrorMessageMaxChars)
  };
}

// src/suite-report.ts
var THEIRS = {
  app_unreachable: "your app stopped answering",
  login_failed: "the login failed twice",
  signed_out: "your app asked for a login again right after one"
};

class SuiteReport {
  counts = { passed: 0, flaky: 0, failed: 0 };
  hasStarted = false;
  buildFails = false;
  stoppedBy = null;
  outcome = null;
  get failsBuild() {
    return this.buildFails;
  }
  started() {
    this.hasStarted = true;
  }
  tested(result) {
    if (result.outcome === "error") {
      this.stoppedBy = result.code === "login_secret_missing" ? `${result.message} is not set in this step's env` : THEIRS[result.code] ?? null;
      return;
    }
    const status = suiteTestStatus(result.attempts ?? []);
    if (status !== "skipped") {
      this.counts[status] += 1;
    }
  }
  answered(answer) {
    this.buildFails ||= answer.failsBuild === true;
  }
  ended(run) {
    this.outcome = run ?? null;
    this.buildFails ||= run?.failsBuild === true;
  }
  report() {
    if (!this.hasStarted && this.outcome === null && !this.buildFails) {
      return null;
    }
    const { level, text } = this.verdict();
    const found = [this.tally(), this.stoppedBy].filter((part) => part !== null).join("; ");
    return {
      level,
      text: found === "" ? `${text}.` : `${text}: ${found}.`,
      url: this.outcome === null ? null : new URL(this.outcome.url).href
    };
  }
  verdict() {
    if (this.buildFails) {
      return { level: "error", text: "Cyclops fails this build" };
    }
    switch (this.outcome?.status) {
      case "passed":
        return { level: "info", text: "Cyclops: the approved tests passed" };
      case "failed":
        return { level: "warning", text: "Cyclops found failures that don’t fail this build" };
      case "errored":
      case undefined:
        return {
          level: "warning",
          text: "Cyclops couldn’t finish the approved tests, which doesn’t fail this build"
        };
    }
  }
  tally() {
    const { passed, flaky, failed } = this.counts;
    const quarantined = Math.min(this.outcome?.quarantinedFailed ?? 0, failed);
    const parts = [
      passed > 0 ? `${String(passed)} passed` : null,
      flaky > 0 ? `${String(flaky)} passed on the second try` : null,
      failed > quarantined ? `${String(failed - quarantined)} failed` : null,
      quarantined > 0 ? `${String(quarantined)} failed in quarantine` : null
    ].filter((part) => part !== null);
    return parts.length === 0 ? null : parts.join(", ");
  }
}

// src/action-step.ts
var NO_OIDC = "Cyclops skipped this run: the job has no GitHub OIDC token. A pull request from a fork " + "gets none; otherwise give the job `permissions: id-token: write`.";
function signInBody(config) {
  return {
    environment: config.environment,
    url: config.url,
    loginUrl: config.loginUrl,
    allowedHosts: [...config.allowedHosts],
    runsTests: true,
    runsSuite: true,
    failOn: config.failOn
  };
}
async function runActionStep(config, runtime) {
  for (const value of Object.values(config.secrets)) {
    mask(value);
  }
  const oidc = config.oidc;
  if (oidc === null) {
    warn(NO_OIDC);
    return false;
  }
  const api = new CyclopsApi(config.apiUrl, runtime.fetchFn);
  const mint = async () => {
    const token = await mintOidcToken(runtime.fetchFn, oidc, config.apiUrl);
    mask(token);
    return token;
  };
  const signedIn = await signInOrSkip({
    ...retrying(runtime),
    api,
    mint,
    body: signInBody(config)
  });
  if (signedIn.kind === "skipped") {
    warn(signedIn.why);
    return false;
  }
  const { session, oidcTokens } = signedIn;
  mask(session.sessionToken);
  log(`Cyclops session ${escapeData(session.sessionId)} (${session.trust} run)`);
  const suite = new SuiteReport;
  try {
    await work({ config, api, session, oidcTokens, suite }, runtime);
  } catch (caught) {
    if (!(caught instanceof ApiUnreachable)) {
      throw caught;
    }
    warn(lostApi(caught));
  }
  const report = suite.report();
  if (report !== null) {
    await printReport(report, config.summaryPath);
  }
  return suite.failsBuild;
}
var lostApi = ({ message }) => `Cyclops lost its connection to the API (${message}), so the step stopped without failing the job.`;
function retrying(runtime) {
  return runtime.retryDelayMs === undefined ? { log } : { log, retryDelayMs: runtime.retryDelayMs };
}
function pollDeps({ api, session, suite }, runtime) {
  return {
    ...retrying(runtime),
    api,
    suite,
    pollTimeoutSeconds: session.pollTimeoutSeconds,
    expiresAt: Date.parse(session.expiresAt),
    now: () => Date.now()
  };
}
async function work(signed, runtime) {
  const polling = pollDeps(signed, runtime);
  const first = await firstCommands(polling);
  if (first === null || await endedIdle(polling, first) !== null) {
    return;
  }
  let browser;
  try {
    browser = await openBrowser(signed, runtime);
  } catch (error) {
    await unopened(signed, runtime, first, error);
    return;
  }
  try {
    await serve(signed, runtime, browser, first);
  } finally {
    await browser.close().catch((error) => {
      log(`Cyclops could not close its browser (${escapeData(failureMessage(error))})`);
    });
  }
}
var NOT_OPENED = "the step could not install or start its browser";
async function unopened(signed, runtime, first, error) {
  if (first[0]?.command.type !== "run_test") {
    await answerOnce(signed, runtime, first[0]);
    throw error;
  }
  await serve(signed, runtime, noBrowser(NOT_OPENED), first);
  const why = failureMessage(error);
  if (signed.suite.report() === null) {
    warn(`Cyclops could not open its browser (${why}), which doesn’t fail this build.`);
  } else {
    log(`Cyclops could not open its browser (${escapeData(why)})`);
  }
}
async function answerOnce({ api }, runtime, waiting) {
  if (waiting === undefined) {
    return;
  }
  const { seq } = waiting;
  try {
    await reached(retrying(runtime), "result", () => api.postResult({ seq, outcome: "error", code: "browser_error", message: NOT_OPENED }));
  } catch (error) {
    log(`Cyclops could not say so to the API (${escapeData(failureMessage(error))})`);
  }
}
async function openBrowser(signed, runtime) {
  const { config, session, oidcTokens } = signed;
  log("Cyclops: installing Chromium");
  const executablePath = await runtime.install({ workDir: config.workDir, env: config.browserEnv });
  return runtime.openBrowser({ config, session, oidcTokens, executablePath, log });
}
async function serve(signed, runtime, browser, first) {
  const { config } = signed;
  await runSession({
    ...pollDeps(signed, runtime),
    browser,
    login: () => logIn2(config, browser),
    loginSet: config.loginUrl !== null,
    suiteLogin: suiteLogin(config),
    redact: (text) => browser.redact(text),
    fetchFn: runtime.fetchFn,
    uploadPrefixes: uploadPrefixes(config.apiUrl)
  }, first).catch((error) => {
    if (!(error instanceof ApiUnreachable)) {
      throw error;
    }
    warn(`${lostApi(error)} The exploration fails on its own.`);
  });
}

// src/exit-code.ts
async function stepExitCode(load, runtime) {
  try {
    return await runActionStep(load(), runtime) ? 1 : 0;
  } catch (caught) {
    error2(`Cyclops: ${caught instanceof Error ? caught.message : "unknown error"}`);
    return 1;
  }
}

// src/main.ts
stepExitCode(loadAndScrubProcessEnv, {
  fetchFn: fetch,
  install: installChromium,
  openBrowser: (input) => openSessionBrowser(input)
}).then((code) => {
  process.exitCode = code;
});
