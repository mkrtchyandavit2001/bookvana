function ah(o, l) {
  for (var s = 0; s < l.length; s++) {
    const u = l[s];
    if (typeof u != "string" && !Array.isArray(u)) {
      for (const d in u)
        if (d !== "default" && !(d in o)) {
          const f = Object.getOwnPropertyDescriptor(u, d);
          f &&
            Object.defineProperty(
              o,
              d,
              f.get ? f : { enumerable: !0, get: () => u[d] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(o, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const l = document.createElement("link").relList;
  if (l && l.supports && l.supports("modulepreload")) return;
  for (const d of document.querySelectorAll('link[rel="modulepreload"]')) u(d);
  new MutationObserver((d) => {
    for (const f of d)
      if (f.type === "childList")
        for (const m of f.addedNodes)
          m.tagName === "LINK" && m.rel === "modulepreload" && u(m);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(d) {
    const f = {};
    return (
      d.integrity && (f.integrity = d.integrity),
      d.referrerPolicy && (f.referrerPolicy = d.referrerPolicy),
      d.crossOrigin === "use-credentials"
        ? (f.credentials = "include")
        : d.crossOrigin === "anonymous"
        ? (f.credentials = "omit")
        : (f.credentials = "same-origin"),
      f
    );
  }
  function u(d) {
    if (d.ep) return;
    d.ep = !0;
    const f = s(d);
    fetch(d.href, f);
  }
})();
function of(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default")
    ? o.default
    : o;
}
var si = { exports: {} },
  To = {},
  li = { exports: {} },
  xe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var bd;
function ih() {
  if (bd) return xe;
  bd = 1;
  var o = Symbol.for("react.element"),
    l = Symbol.for("react.portal"),
    s = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    d = Symbol.for("react.profiler"),
    f = Symbol.for("react.provider"),
    m = Symbol.for("react.context"),
    g = Symbol.for("react.forward_ref"),
    v = Symbol.for("react.suspense"),
    y = Symbol.for("react.memo"),
    w = Symbol.for("react.lazy"),
    h = Symbol.iterator;
  function A(S) {
    return S === null || typeof S != "object"
      ? null
      : ((S = (h && S[h]) || S["@@iterator"]),
        typeof S == "function" ? S : null);
  }
  var F = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    j = Object.assign,
    T = {};
  function R(S, I, V) {
    (this.props = S),
      (this.context = I),
      (this.refs = T),
      (this.updater = V || F);
  }
  (R.prototype.isReactComponent = {}),
    (R.prototype.setState = function (S, I) {
      if (typeof S != "object" && typeof S != "function" && S != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, S, I, "setState");
    }),
    (R.prototype.forceUpdate = function (S) {
      this.updater.enqueueForceUpdate(this, S, "forceUpdate");
    });
  function D() {}
  D.prototype = R.prototype;
  function G(S, I, V) {
    (this.props = S),
      (this.context = I),
      (this.refs = T),
      (this.updater = V || F);
  }
  var J = (G.prototype = new D());
  (J.constructor = G), j(J, R.prototype), (J.isPureReactComponent = !0);
  var U = Array.isArray,
    O = Object.prototype.hasOwnProperty,
    Q = { current: null },
    le = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Y(S, I, V) {
    var q,
      re = {},
      pe = null,
      ce = null;
    if (I != null)
      for (q in (I.ref !== void 0 && (ce = I.ref),
      I.key !== void 0 && (pe = "" + I.key),
      I))
        O.call(I, q) && !le.hasOwnProperty(q) && (re[q] = I[q]);
    var ie = arguments.length - 2;
    if (ie === 1) re.children = V;
    else if (1 < ie) {
      for (var we = Array(ie), ze = 0; ze < ie; ze++)
        we[ze] = arguments[ze + 2];
      re.children = we;
    }
    if (S && S.defaultProps)
      for (q in ((ie = S.defaultProps), ie))
        re[q] === void 0 && (re[q] = ie[q]);
    return {
      $$typeof: o,
      type: S,
      key: pe,
      ref: ce,
      props: re,
      _owner: Q.current,
    };
  }
  function _e(S, I) {
    return {
      $$typeof: o,
      type: S.type,
      key: I,
      ref: S.ref,
      props: S.props,
      _owner: S._owner,
    };
  }
  function He(S) {
    return typeof S == "object" && S !== null && S.$$typeof === o;
  }
  function Xe(S) {
    var I = { "=": "=0", ":": "=2" };
    return (
      "$" +
      S.replace(/[=:]/g, function (V) {
        return I[V];
      })
    );
  }
  var Re = /\/+/g;
  function be(S, I) {
    return typeof S == "object" && S !== null && S.key != null
      ? Xe("" + S.key)
      : I.toString(36);
  }
  function Ce(S, I, V, q, re) {
    var pe = typeof S;
    (pe === "undefined" || pe === "boolean") && (S = null);
    var ce = !1;
    if (S === null) ce = !0;
    else
      switch (pe) {
        case "string":
        case "number":
          ce = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case o:
            case l:
              ce = !0;
          }
      }
    if (ce)
      return (
        (ce = S),
        (re = re(ce)),
        (S = q === "" ? "." + be(ce, 0) : q),
        U(re)
          ? ((V = ""),
            S != null && (V = S.replace(Re, "$&/") + "/"),
            Ce(re, I, V, "", function (ze) {
              return ze;
            }))
          : re != null &&
            (He(re) &&
              (re = _e(
                re,
                V +
                  (!re.key || (ce && ce.key === re.key)
                    ? ""
                    : ("" + re.key).replace(Re, "$&/") + "/") +
                  S
              )),
            I.push(re)),
        1
      );
    if (((ce = 0), (q = q === "" ? "." : q + ":"), U(S)))
      for (var ie = 0; ie < S.length; ie++) {
        pe = S[ie];
        var we = q + be(pe, ie);
        ce += Ce(pe, I, V, we, re);
      }
    else if (((we = A(S)), typeof we == "function"))
      for (S = we.call(S), ie = 0; !(pe = S.next()).done; )
        (pe = pe.value), (we = q + be(pe, ie++)), (ce += Ce(pe, I, V, we, re));
    else if (pe === "object")
      throw (
        ((I = String(S)),
        Error(
          "Objects are not valid as a React child (found: " +
            (I === "[object Object]"
              ? "object with keys {" + Object.keys(S).join(", ") + "}"
              : I) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    return ce;
  }
  function Ae(S, I, V) {
    if (S == null) return S;
    var q = [],
      re = 0;
    return (
      Ce(S, q, "", "", function (pe) {
        return I.call(V, pe, re++);
      }),
      q
    );
  }
  function oe(S) {
    if (S._status === -1) {
      var I = S._result;
      (I = I()),
        I.then(
          function (V) {
            (S._status === 0 || S._status === -1) &&
              ((S._status = 1), (S._result = V));
          },
          function (V) {
            (S._status === 0 || S._status === -1) &&
              ((S._status = 2), (S._result = V));
          }
        ),
        S._status === -1 && ((S._status = 0), (S._result = I));
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var fe = { current: null },
    P = { transition: null },
    ne = {
      ReactCurrentDispatcher: fe,
      ReactCurrentBatchConfig: P,
      ReactCurrentOwner: Q,
    };
  function $() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (xe.Children = {
      map: Ae,
      forEach: function (S, I, V) {
        Ae(
          S,
          function () {
            I.apply(this, arguments);
          },
          V
        );
      },
      count: function (S) {
        var I = 0;
        return (
          Ae(S, function () {
            I++;
          }),
          I
        );
      },
      toArray: function (S) {
        return (
          Ae(S, function (I) {
            return I;
          }) || []
        );
      },
      only: function (S) {
        if (!He(S))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return S;
      },
    }),
    (xe.Component = R),
    (xe.Fragment = s),
    (xe.Profiler = d),
    (xe.PureComponent = G),
    (xe.StrictMode = u),
    (xe.Suspense = v),
    (xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ne),
    (xe.act = $),
    (xe.cloneElement = function (S, I, V) {
      if (S == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            S +
            "."
        );
      var q = j({}, S.props),
        re = S.key,
        pe = S.ref,
        ce = S._owner;
      if (I != null) {
        if (
          (I.ref !== void 0 && ((pe = I.ref), (ce = Q.current)),
          I.key !== void 0 && (re = "" + I.key),
          S.type && S.type.defaultProps)
        )
          var ie = S.type.defaultProps;
        for (we in I)
          O.call(I, we) &&
            !le.hasOwnProperty(we) &&
            (q[we] = I[we] === void 0 && ie !== void 0 ? ie[we] : I[we]);
      }
      var we = arguments.length - 2;
      if (we === 1) q.children = V;
      else if (1 < we) {
        ie = Array(we);
        for (var ze = 0; ze < we; ze++) ie[ze] = arguments[ze + 2];
        q.children = ie;
      }
      return {
        $$typeof: o,
        type: S.type,
        key: re,
        ref: pe,
        props: q,
        _owner: ce,
      };
    }),
    (xe.createContext = function (S) {
      return (
        (S = {
          $$typeof: m,
          _currentValue: S,
          _currentValue2: S,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (S.Provider = { $$typeof: f, _context: S }),
        (S.Consumer = S)
      );
    }),
    (xe.createElement = Y),
    (xe.createFactory = function (S) {
      var I = Y.bind(null, S);
      return (I.type = S), I;
    }),
    (xe.createRef = function () {
      return { current: null };
    }),
    (xe.forwardRef = function (S) {
      return { $$typeof: g, render: S };
    }),
    (xe.isValidElement = He),
    (xe.lazy = function (S) {
      return { $$typeof: w, _payload: { _status: -1, _result: S }, _init: oe };
    }),
    (xe.memo = function (S, I) {
      return { $$typeof: y, type: S, compare: I === void 0 ? null : I };
    }),
    (xe.startTransition = function (S) {
      var I = P.transition;
      P.transition = {};
      try {
        S();
      } finally {
        P.transition = I;
      }
    }),
    (xe.unstable_act = $),
    (xe.useCallback = function (S, I) {
      return fe.current.useCallback(S, I);
    }),
    (xe.useContext = function (S) {
      return fe.current.useContext(S);
    }),
    (xe.useDebugValue = function () {}),
    (xe.useDeferredValue = function (S) {
      return fe.current.useDeferredValue(S);
    }),
    (xe.useEffect = function (S, I) {
      return fe.current.useEffect(S, I);
    }),
    (xe.useId = function () {
      return fe.current.useId();
    }),
    (xe.useImperativeHandle = function (S, I, V) {
      return fe.current.useImperativeHandle(S, I, V);
    }),
    (xe.useInsertionEffect = function (S, I) {
      return fe.current.useInsertionEffect(S, I);
    }),
    (xe.useLayoutEffect = function (S, I) {
      return fe.current.useLayoutEffect(S, I);
    }),
    (xe.useMemo = function (S, I) {
      return fe.current.useMemo(S, I);
    }),
    (xe.useReducer = function (S, I, V) {
      return fe.current.useReducer(S, I, V);
    }),
    (xe.useRef = function (S) {
      return fe.current.useRef(S);
    }),
    (xe.useState = function (S) {
      return fe.current.useState(S);
    }),
    (xe.useSyncExternalStore = function (S, I, V) {
      return fe.current.useSyncExternalStore(S, I, V);
    }),
    (xe.useTransition = function () {
      return fe.current.useTransition();
    }),
    (xe.version = "18.3.1"),
    xe
  );
}
var Nd;
function ji() {
  return Nd || ((Nd = 1), (li.exports = ih())), li.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Sd;
function ch() {
  if (Sd) return To;
  Sd = 1;
  var o = ji(),
    l = Symbol.for("react.element"),
    s = Symbol.for("react.fragment"),
    u = Object.prototype.hasOwnProperty,
    d = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function m(g, v, y) {
    var w,
      h = {},
      A = null,
      F = null;
    y !== void 0 && (A = "" + y),
      v.key !== void 0 && (A = "" + v.key),
      v.ref !== void 0 && (F = v.ref);
    for (w in v) u.call(v, w) && !f.hasOwnProperty(w) && (h[w] = v[w]);
    if (g && g.defaultProps)
      for (w in ((v = g.defaultProps), v)) h[w] === void 0 && (h[w] = v[w]);
    return {
      $$typeof: l,
      type: g,
      key: A,
      ref: F,
      props: h,
      _owner: d.current,
    };
  }
  return (To.Fragment = s), (To.jsx = m), (To.jsxs = m), To;
}
var kd;
function uh() {
  return kd || ((kd = 1), (si.exports = ch())), si.exports;
}
var c = uh(),
  tl = {},
  ai = { exports: {} },
  xt = {},
  ii = { exports: {} },
  ci = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var jd;
function dh() {
  return (
    jd ||
      ((jd = 1),
      (function (o) {
        function l(P, ne) {
          var $ = P.length;
          P.push(ne);
          e: for (; 0 < $; ) {
            var S = ($ - 1) >>> 1,
              I = P[S];
            if (0 < d(I, ne)) (P[S] = ne), (P[$] = I), ($ = S);
            else break e;
          }
        }
        function s(P) {
          return P.length === 0 ? null : P[0];
        }
        function u(P) {
          if (P.length === 0) return null;
          var ne = P[0],
            $ = P.pop();
          if ($ !== ne) {
            P[0] = $;
            e: for (var S = 0, I = P.length, V = I >>> 1; S < V; ) {
              var q = 2 * (S + 1) - 1,
                re = P[q],
                pe = q + 1,
                ce = P[pe];
              if (0 > d(re, $))
                pe < I && 0 > d(ce, re)
                  ? ((P[S] = ce), (P[pe] = $), (S = pe))
                  : ((P[S] = re), (P[q] = $), (S = q));
              else if (pe < I && 0 > d(ce, $))
                (P[S] = ce), (P[pe] = $), (S = pe);
              else break e;
            }
          }
          return ne;
        }
        function d(P, ne) {
          var $ = P.sortIndex - ne.sortIndex;
          return $ !== 0 ? $ : P.id - ne.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var f = performance;
          o.unstable_now = function () {
            return f.now();
          };
        } else {
          var m = Date,
            g = m.now();
          o.unstable_now = function () {
            return m.now() - g;
          };
        }
        var v = [],
          y = [],
          w = 1,
          h = null,
          A = 3,
          F = !1,
          j = !1,
          T = !1,
          R = typeof setTimeout == "function" ? setTimeout : null,
          D = typeof clearTimeout == "function" ? clearTimeout : null,
          G = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function J(P) {
          for (var ne = s(y); ne !== null; ) {
            if (ne.callback === null) u(y);
            else if (ne.startTime <= P)
              u(y), (ne.sortIndex = ne.expirationTime), l(v, ne);
            else break;
            ne = s(y);
          }
        }
        function U(P) {
          if (((T = !1), J(P), !j))
            if (s(v) !== null) (j = !0), oe(O);
            else {
              var ne = s(y);
              ne !== null && fe(U, ne.startTime - P);
            }
        }
        function O(P, ne) {
          (j = !1), T && ((T = !1), D(Y), (Y = -1)), (F = !0);
          var $ = A;
          try {
            for (
              J(ne), h = s(v);
              h !== null && (!(h.expirationTime > ne) || (P && !Xe()));

            ) {
              var S = h.callback;
              if (typeof S == "function") {
                (h.callback = null), (A = h.priorityLevel);
                var I = S(h.expirationTime <= ne);
                (ne = o.unstable_now()),
                  typeof I == "function"
                    ? (h.callback = I)
                    : h === s(v) && u(v),
                  J(ne);
              } else u(v);
              h = s(v);
            }
            if (h !== null) var V = !0;
            else {
              var q = s(y);
              q !== null && fe(U, q.startTime - ne), (V = !1);
            }
            return V;
          } finally {
            (h = null), (A = $), (F = !1);
          }
        }
        var Q = !1,
          le = null,
          Y = -1,
          _e = 5,
          He = -1;
        function Xe() {
          return !(o.unstable_now() - He < _e);
        }
        function Re() {
          if (le !== null) {
            var P = o.unstable_now();
            He = P;
            var ne = !0;
            try {
              ne = le(!0, P);
            } finally {
              ne ? be() : ((Q = !1), (le = null));
            }
          } else Q = !1;
        }
        var be;
        if (typeof G == "function")
          be = function () {
            G(Re);
          };
        else if (typeof MessageChannel < "u") {
          var Ce = new MessageChannel(),
            Ae = Ce.port2;
          (Ce.port1.onmessage = Re),
            (be = function () {
              Ae.postMessage(null);
            });
        } else
          be = function () {
            R(Re, 0);
          };
        function oe(P) {
          (le = P), Q || ((Q = !0), be());
        }
        function fe(P, ne) {
          Y = R(function () {
            P(o.unstable_now());
          }, ne);
        }
        (o.unstable_IdlePriority = 5),
          (o.unstable_ImmediatePriority = 1),
          (o.unstable_LowPriority = 4),
          (o.unstable_NormalPriority = 3),
          (o.unstable_Profiling = null),
          (o.unstable_UserBlockingPriority = 2),
          (o.unstable_cancelCallback = function (P) {
            P.callback = null;
          }),
          (o.unstable_continueExecution = function () {
            j || F || ((j = !0), oe(O));
          }),
          (o.unstable_forceFrameRate = function (P) {
            0 > P || 125 < P
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (_e = 0 < P ? Math.floor(1e3 / P) : 5);
          }),
          (o.unstable_getCurrentPriorityLevel = function () {
            return A;
          }),
          (o.unstable_getFirstCallbackNode = function () {
            return s(v);
          }),
          (o.unstable_next = function (P) {
            switch (A) {
              case 1:
              case 2:
              case 3:
                var ne = 3;
                break;
              default:
                ne = A;
            }
            var $ = A;
            A = ne;
            try {
              return P();
            } finally {
              A = $;
            }
          }),
          (o.unstable_pauseExecution = function () {}),
          (o.unstable_requestPaint = function () {}),
          (o.unstable_runWithPriority = function (P, ne) {
            switch (P) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                P = 3;
            }
            var $ = A;
            A = P;
            try {
              return ne();
            } finally {
              A = $;
            }
          }),
          (o.unstable_scheduleCallback = function (P, ne, $) {
            var S = o.unstable_now();
            switch (
              (typeof $ == "object" && $ !== null
                ? (($ = $.delay),
                  ($ = typeof $ == "number" && 0 < $ ? S + $ : S))
                : ($ = S),
              P)
            ) {
              case 1:
                var I = -1;
                break;
              case 2:
                I = 250;
                break;
              case 5:
                I = 1073741823;
                break;
              case 4:
                I = 1e4;
                break;
              default:
                I = 5e3;
            }
            return (
              (I = $ + I),
              (P = {
                id: w++,
                callback: ne,
                priorityLevel: P,
                startTime: $,
                expirationTime: I,
                sortIndex: -1,
              }),
              $ > S
                ? ((P.sortIndex = $),
                  l(y, P),
                  s(v) === null &&
                    P === s(y) &&
                    (T ? (D(Y), (Y = -1)) : (T = !0), fe(U, $ - S)))
                : ((P.sortIndex = I), l(v, P), j || F || ((j = !0), oe(O))),
              P
            );
          }),
          (o.unstable_shouldYield = Xe),
          (o.unstable_wrapCallback = function (P) {
            var ne = A;
            return function () {
              var $ = A;
              A = ne;
              try {
                return P.apply(this, arguments);
              } finally {
                A = $;
              }
            };
          });
      })(ci)),
    ci
  );
}
var Ed;
function fh() {
  return Ed || ((Ed = 1), (ii.exports = dh())), ii.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Cd;
function ph() {
  if (Cd) return xt;
  Cd = 1;
  var o = ji(),
    l = fh();
  function s(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var u = new Set(),
    d = {};
  function f(e, t) {
    m(e, t), m(e + "Capture", t);
  }
  function m(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var g = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    v = Object.prototype.hasOwnProperty,
    y =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    w = {},
    h = {};
  function A(e) {
    return v.call(h, e)
      ? !0
      : v.call(w, e)
      ? !1
      : y.test(e)
      ? (h[e] = !0)
      : ((w[e] = !0), !1);
  }
  function F(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function j(e, t, n, r) {
    if (t === null || typeof t > "u" || F(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function T(e, t, n, r, a, i, p) {
    (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = r),
      (this.attributeNamespace = a),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = i),
      (this.removeEmptyString = p);
  }
  var R = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      R[e] = new T(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      R[t] = new T(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (
      e
    ) {
      R[e] = new T(e, 2, !1, e.toLowerCase(), null, !1, !1);
    }),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      R[e] = new T(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        R[e] = new T(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      R[e] = new T(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      R[e] = new T(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      R[e] = new T(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      R[e] = new T(e, 5, !1, e.toLowerCase(), null, !1, !1);
    });
  var D = /[\-:]([a-z])/g;
  function G(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(D, G);
      R[t] = new T(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(D, G);
        R[t] = new T(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(D, G);
      R[t] = new T(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      R[e] = new T(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (R.xlinkHref = new T(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      R[e] = new T(e, 1, !1, e.toLowerCase(), null, !0, !0);
    });
  function J(e, t, n, r) {
    var a = R.hasOwnProperty(t) ? R[t] : null;
    (a !== null
      ? a.type !== 0
      : r ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (j(t, n, a, r) && (n = null),
      r || a === null
        ? A(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : a.mustUseProperty
        ? (e[a.propertyName] = n === null ? (a.type === 3 ? !1 : "") : n)
        : ((t = a.attributeName),
          (r = a.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((a = a.type),
              (n = a === 3 || (a === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var U = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    O = Symbol.for("react.element"),
    Q = Symbol.for("react.portal"),
    le = Symbol.for("react.fragment"),
    Y = Symbol.for("react.strict_mode"),
    _e = Symbol.for("react.profiler"),
    He = Symbol.for("react.provider"),
    Xe = Symbol.for("react.context"),
    Re = Symbol.for("react.forward_ref"),
    be = Symbol.for("react.suspense"),
    Ce = Symbol.for("react.suspense_list"),
    Ae = Symbol.for("react.memo"),
    oe = Symbol.for("react.lazy"),
    fe = Symbol.for("react.offscreen"),
    P = Symbol.iterator;
  function ne(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (P && e[P]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var $ = Object.assign,
    S;
  function I(e) {
    if (S === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        S = (t && t[1]) || "";
      }
    return (
      `
` +
      S +
      e
    );
  }
  var V = !1;
  function q(e, t) {
    if (!e || V) return "";
    V = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (C) {
            var r = C;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (C) {
            r = C;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (C) {
          r = C;
        }
        e();
      }
    } catch (C) {
      if (C && r && typeof C.stack == "string") {
        for (
          var a = C.stack.split(`
`),
            i = r.stack.split(`
`),
            p = a.length - 1,
            x = i.length - 1;
          1 <= p && 0 <= x && a[p] !== i[x];

        )
          x--;
        for (; 1 <= p && 0 <= x; p--, x--)
          if (a[p] !== i[x]) {
            if (p !== 1 || x !== 1)
              do
                if ((p--, x--, 0 > x || a[p] !== i[x])) {
                  var b =
                    `
` + a[p].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      b.includes("<anonymous>") &&
                      (b = b.replace("<anonymous>", e.displayName)),
                    b
                  );
                }
              while (1 <= p && 0 <= x);
            break;
          }
      }
    } finally {
      (V = !1), (Error.prepareStackTrace = n);
    }
    return (e = e ? e.displayName || e.name : "") ? I(e) : "";
  }
  function re(e) {
    switch (e.tag) {
      case 5:
        return I(e.type);
      case 16:
        return I("Lazy");
      case 13:
        return I("Suspense");
      case 19:
        return I("SuspenseList");
      case 0:
      case 2:
      case 15:
        return (e = q(e.type, !1)), e;
      case 11:
        return (e = q(e.type.render, !1)), e;
      case 1:
        return (e = q(e.type, !0)), e;
      default:
        return "";
    }
  }
  function pe(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case le:
        return "Fragment";
      case Q:
        return "Portal";
      case _e:
        return "Profiler";
      case Y:
        return "StrictMode";
      case be:
        return "Suspense";
      case Ce:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Xe:
          return (e.displayName || "Context") + ".Consumer";
        case He:
          return (e._context.displayName || "Context") + ".Provider";
        case Re:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Ae:
          return (
            (t = e.displayName || null), t !== null ? t : pe(e.type) || "Memo"
          );
        case oe:
          (t = e._payload), (e = e._init);
          try {
            return pe(e(t));
          } catch {}
      }
    return null;
  }
  function ce(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return pe(t);
      case 8:
        return t === Y ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ie(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function we(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function ze(e) {
    var t = we(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      r = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var a = n.get,
        i = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return a.call(this);
          },
          set: function (p) {
            (r = "" + p), i.call(this, p);
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (p) {
            r = "" + p;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function Nt(e) {
    e._valueTracker || (e._valueTracker = ze(e));
  }
  function ft(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = we(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function ur(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Un(e, t) {
    var n = t.checked;
    return $({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function Wo(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      r = t.checked != null ? t.checked : t.defaultChecked;
    (n = ie(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      });
  }
  function $r(e, t) {
    (t = t.checked), t != null && J(e, "checked", t, !1);
  }
  function en(e, t) {
    $r(e, t);
    var n = ie(t.value),
      r = t.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value")
      ? St(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && St(e, t.type, ie(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked);
  }
  function Qr(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (
        !(
          (r !== "submit" && r !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      (t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n);
  }
  function St(e, t, n) {
    (t !== "number" || ur(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Hn = Array.isArray;
  function mn(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
      for (n = 0; n < e.length; n++)
        (a = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== a && (e[n].selected = a),
          a && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ie(n), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === n) {
          (e[a].selected = !0), r && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function et(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return $({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function tn(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(s(92));
        if (Hn(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), (n = t);
    }
    e._wrapperState = { initialValue: ie(n) };
  }
  function $o(e, t) {
    var n = ie(t.value),
      r = ie(t.defaultValue);
    n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      r != null && (e.defaultValue = "" + r);
  }
  function Qo(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function Vn(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function qr(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? Vn(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
  }
  var Wn,
    dr = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, r, a) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, r, a);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          Wn = Wn || document.createElement("div"),
            Wn.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = Wn.firstChild;
          e.firstChild;

        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function Rt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var hn = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    gn = ["Webkit", "ms", "Moz", "O"];
  Object.keys(hn).forEach(function (e) {
    gn.forEach(function (t) {
      (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (hn[t] = hn[e]);
    });
  });
  function qo(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (hn.hasOwnProperty(e) && hn[e])
      ? ("" + t).trim()
      : t + "px";
  }
  function Go(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          a = qo(n, t[n], r);
        n === "float" && (n = "cssFloat"), r ? e.setProperty(n, a) : (e[n] = a);
      }
  }
  var Yo = $(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    }
  );
  function fr(e, t) {
    if (t) {
      if (Yo[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function Gr(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var $n = null;
  function At(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Yr = null,
    yn = null,
    nn = null;
  function Jr(e) {
    if ((e = yo(e))) {
      if (typeof Yr != "function") throw Error(s(280));
      var t = e.stateNode;
      t && ((t = gs(t)), Yr(e.stateNode, e.type, t));
    }
  }
  function he(e) {
    yn ? (nn ? nn.push(e) : (nn = [e])) : (yn = e);
  }
  function Fe() {
    if (yn) {
      var e = yn,
        t = nn;
      if (((nn = yn = null), Jr(e), t)) for (e = 0; e < t.length; e++) Jr(t[e]);
    }
  }
  function $e(e, t) {
    return e(t);
  }
  function ot() {}
  var xn = !1;
  function Ve(e, t, n) {
    if (xn) return e(t, n);
    xn = !0;
    try {
      return $e(e, t, n);
    } finally {
      (xn = !1), (yn !== null || nn !== null) && (ot(), Fe());
    }
  }
  function Ye(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = gs(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var vn = !1;
  if (g)
    try {
      var tt = {};
      Object.defineProperty(tt, "passive", {
        get: function () {
          vn = !0;
        },
      }),
        window.addEventListener("test", tt, tt),
        window.removeEventListener("test", tt, tt);
    } catch {
      vn = !1;
    }
  function kt(e, t, n, r, a, i, p, x, b) {
    var C = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, C);
    } catch (B) {
      this.onError(B);
    }
  }
  var wn = !1,
    Pt = null,
    Zr = !1,
    kl = null,
    mp = {
      onError: function (e) {
        (wn = !0), (Pt = e);
      },
    };
  function hp(e, t, n, r, a, i, p, x, b) {
    (wn = !1), (Pt = null), kt.apply(mp, arguments);
  }
  function gp(e, t, n, r, a, i, p, x, b) {
    if ((hp.apply(this, arguments), wn)) {
      if (wn) {
        var C = Pt;
        (wn = !1), (Pt = null);
      } else throw Error(s(198));
      Zr || ((Zr = !0), (kl = C));
    }
  }
  function Qn(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do (t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Wi(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function $i(e) {
    if (Qn(e) !== e) throw Error(s(188));
  }
  function yp(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = Qn(e)), t === null)) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var a = n.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (((r = a.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === n) return $i(a), e;
          if (i === r) return $i(a), t;
          i = i.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) (n = a), (r = i);
      else {
        for (var p = !1, x = a.child; x; ) {
          if (x === n) {
            (p = !0), (n = a), (r = i);
            break;
          }
          if (x === r) {
            (p = !0), (r = a), (n = i);
            break;
          }
          x = x.sibling;
        }
        if (!p) {
          for (x = i.child; x; ) {
            if (x === n) {
              (p = !0), (n = i), (r = a);
              break;
            }
            if (x === r) {
              (p = !0), (r = i), (n = a);
              break;
            }
            x = x.sibling;
          }
          if (!p) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function Qi(e) {
    return (e = yp(e)), e !== null ? qi(e) : null;
  }
  function qi(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = qi(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Gi = l.unstable_scheduleCallback,
    Yi = l.unstable_cancelCallback,
    xp = l.unstable_shouldYield,
    vp = l.unstable_requestPaint,
    Be = l.unstable_now,
    wp = l.unstable_getCurrentPriorityLevel,
    jl = l.unstable_ImmediatePriority,
    Ji = l.unstable_UserBlockingPriority,
    Jo = l.unstable_NormalPriority,
    bp = l.unstable_LowPriority,
    Zi = l.unstable_IdlePriority,
    Zo = null,
    qt = null;
  function Np(e) {
    if (qt && typeof qt.onCommitFiberRoot == "function")
      try {
        qt.onCommitFiberRoot(Zo, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var Lt = Math.clz32 ? Math.clz32 : jp,
    Sp = Math.log,
    kp = Math.LN2;
  function jp(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((Sp(e) / kp) | 0)) | 0;
  }
  var Ko = 64,
    Xo = 4194304;
  function Kr(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function es(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      a = e.suspendedLanes,
      i = e.pingedLanes,
      p = n & 268435455;
    if (p !== 0) {
      var x = p & ~a;
      x !== 0 ? (r = Kr(x)) : ((i &= p), i !== 0 && (r = Kr(i)));
    } else (p = n & ~a), p !== 0 ? (r = Kr(p)) : i !== 0 && (r = Kr(i));
    if (r === 0) return 0;
    if (
      t !== 0 &&
      t !== r &&
      (t & a) === 0 &&
      ((a = r & -r), (i = t & -t), a >= i || (a === 16 && (i & 4194240) !== 0))
    )
      return t;
    if (((r & 4) !== 0 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= r; 0 < t; )
        (n = 31 - Lt(t)), (a = 1 << n), (r |= e[n]), (t &= ~a);
    return r;
  }
  function Ep(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Cp(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        a = e.expirationTimes,
        i = e.pendingLanes;
      0 < i;

    ) {
      var p = 31 - Lt(i),
        x = 1 << p,
        b = a[p];
      b === -1
        ? ((x & n) === 0 || (x & r) !== 0) && (a[p] = Ep(x, t))
        : b <= t && (e.expiredLanes |= x),
        (i &= ~x);
    }
  }
  function El(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function Ki() {
    var e = Ko;
    return (Ko <<= 1), (Ko & 4194240) === 0 && (Ko = 64), e;
  }
  function Cl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Xr(e, t, n) {
    (e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - Lt(t)),
      (e[t] = n);
  }
  function _p(e, t) {
    var n = e.pendingLanes & ~t;
    (e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements);
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var a = 31 - Lt(n),
        i = 1 << a;
      (t[a] = 0), (r[a] = -1), (e[a] = -1), (n &= ~i);
    }
  }
  function _l(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var r = 31 - Lt(n),
        a = 1 << r;
      (a & t) | (e[r] & t) && (e[r] |= t), (n &= ~a);
    }
  }
  var ke = 0;
  function Xi(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var ec,
    Rl,
    tc,
    nc,
    rc,
    Al = !1,
    ts = [],
    bn = null,
    Nn = null,
    Sn = null,
    eo = new Map(),
    to = new Map(),
    kn = [],
    Rp =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " "
      );
  function oc(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        bn = null;
        break;
      case "dragenter":
      case "dragleave":
        Nn = null;
        break;
      case "mouseover":
      case "mouseout":
        Sn = null;
        break;
      case "pointerover":
      case "pointerout":
        eo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        to.delete(t.pointerId);
    }
  }
  function no(e, t, n, r, a, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: i,
          targetContainers: [a],
        }),
        t !== null && ((t = yo(t)), t !== null && Rl(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        a !== null && t.indexOf(a) === -1 && t.push(a),
        e);
  }
  function Ap(e, t, n, r, a) {
    switch (t) {
      case "focusin":
        return (bn = no(bn, e, t, n, r, a)), !0;
      case "dragenter":
        return (Nn = no(Nn, e, t, n, r, a)), !0;
      case "mouseover":
        return (Sn = no(Sn, e, t, n, r, a)), !0;
      case "pointerover":
        var i = a.pointerId;
        return eo.set(i, no(eo.get(i) || null, e, t, n, r, a)), !0;
      case "gotpointercapture":
        return (
          (i = a.pointerId), to.set(i, no(to.get(i) || null, e, t, n, r, a)), !0
        );
    }
    return !1;
  }
  function sc(e) {
    var t = qn(e.target);
    if (t !== null) {
      var n = Qn(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = Wi(n)), t !== null)) {
            (e.blockedOn = t),
              rc(e.priority, function () {
                tc(n);
              });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ns(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Tl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ($n = r), n.target.dispatchEvent(r), ($n = null);
      } else return (t = yo(n)), t !== null && Rl(t), (e.blockedOn = n), !1;
      t.shift();
    }
    return !0;
  }
  function lc(e, t, n) {
    ns(e) && n.delete(t);
  }
  function Pp() {
    (Al = !1),
      bn !== null && ns(bn) && (bn = null),
      Nn !== null && ns(Nn) && (Nn = null),
      Sn !== null && ns(Sn) && (Sn = null),
      eo.forEach(lc),
      to.forEach(lc);
  }
  function ro(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Al ||
        ((Al = !0),
        l.unstable_scheduleCallback(l.unstable_NormalPriority, Pp)));
  }
  function oo(e) {
    function t(a) {
      return ro(a, e);
    }
    if (0 < ts.length) {
      ro(ts[0], e);
      for (var n = 1; n < ts.length; n++) {
        var r = ts[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      bn !== null && ro(bn, e),
        Nn !== null && ro(Nn, e),
        Sn !== null && ro(Sn, e),
        eo.forEach(t),
        to.forEach(t),
        n = 0;
      n < kn.length;
      n++
    )
      (r = kn[n]), r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < kn.length && ((n = kn[0]), n.blockedOn === null); )
      sc(n), n.blockedOn === null && kn.shift();
  }
  var pr = U.ReactCurrentBatchConfig,
    rs = !0;
  function Tp(e, t, n, r) {
    var a = ke,
      i = pr.transition;
    pr.transition = null;
    try {
      (ke = 1), Pl(e, t, n, r);
    } finally {
      (ke = a), (pr.transition = i);
    }
  }
  function Op(e, t, n, r) {
    var a = ke,
      i = pr.transition;
    pr.transition = null;
    try {
      (ke = 4), Pl(e, t, n, r);
    } finally {
      (ke = a), (pr.transition = i);
    }
  }
  function Pl(e, t, n, r) {
    if (rs) {
      var a = Tl(e, t, n, r);
      if (a === null) Yl(e, t, r, os, n), oc(e, r);
      else if (Ap(a, e, t, n, r)) r.stopPropagation();
      else if ((oc(e, r), t & 4 && -1 < Rp.indexOf(e))) {
        for (; a !== null; ) {
          var i = yo(a);
          if (
            (i !== null && ec(i),
            (i = Tl(e, t, n, r)),
            i === null && Yl(e, t, r, os, n),
            i === a)
          )
            break;
          a = i;
        }
        a !== null && r.stopPropagation();
      } else Yl(e, t, r, null, n);
    }
  }
  var os = null;
  function Tl(e, t, n, r) {
    if (((os = null), (e = At(r)), (e = qn(e)), e !== null))
      if (((t = Qn(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = Wi(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return (os = e), null;
  }
  function ac(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (wp()) {
          case jl:
            return 1;
          case Ji:
            return 4;
          case Jo:
          case bp:
            return 16;
          case Zi:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var jn = null,
    Ol = null,
    ss = null;
  function ic() {
    if (ss) return ss;
    var e,
      t = Ol,
      n = t.length,
      r,
      a = "value" in jn ? jn.value : jn.textContent,
      i = a.length;
    for (e = 0; e < n && t[e] === a[e]; e++);
    var p = n - e;
    for (r = 1; r <= p && t[n - r] === a[i - r]; r++);
    return (ss = a.slice(e, 1 < r ? 1 - r : void 0));
  }
  function ls(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function as() {
    return !0;
  }
  function cc() {
    return !1;
  }
  function jt(e) {
    function t(n, r, a, i, p) {
      (this._reactName = n),
        (this._targetInst = a),
        (this.type = r),
        (this.nativeEvent = i),
        (this.target = p),
        (this.currentTarget = null);
      for (var x in e)
        e.hasOwnProperty(x) && ((n = e[x]), (this[x] = n ? n(i) : i[x]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? as
          : cc),
        (this.isPropagationStopped = cc),
        this
      );
    }
    return (
      $(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = as));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = as));
        },
        persist: function () {},
        isPersistent: as,
      }),
      t
    );
  }
  var mr = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Il = jt(mr),
    so = $({}, mr, { view: 0, detail: 0 }),
    Ip = jt(so),
    zl,
    Dl,
    lo,
    is = $({}, so, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Ll,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== lo &&
              (lo && e.type === "mousemove"
                ? ((zl = e.screenX - lo.screenX), (Dl = e.screenY - lo.screenY))
                : (Dl = zl = 0),
              (lo = e)),
            zl);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Dl;
      },
    }),
    uc = jt(is),
    zp = $({}, is, { dataTransfer: 0 }),
    Dp = jt(zp),
    Mp = $({}, so, { relatedTarget: 0 }),
    Ml = jt(Mp),
    Lp = $({}, mr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Fp = jt(Lp),
    Bp = $({}, mr, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Up = jt(Bp),
    Hp = $({}, mr, { data: 0 }),
    dc = jt(Hp),
    Vp = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    Wp = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    $p = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Qp(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = $p[e])
      ? !!t[e]
      : !1;
  }
  function Ll() {
    return Qp;
  }
  var qp = $({}, so, {
      key: function (e) {
        if (e.key) {
          var t = Vp[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = ls(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
          ? Wp[e.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Ll,
      charCode: function (e) {
        return e.type === "keypress" ? ls(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? ls(e)
          : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
      },
    }),
    Gp = jt(qp),
    Yp = $({}, is, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    fc = jt(Yp),
    Jp = $({}, so, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Ll,
    }),
    Zp = jt(Jp),
    Kp = $({}, mr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Xp = jt(Kp),
    em = $({}, is, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
          ? -e.wheelDeltaX
          : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
          ? -e.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    tm = jt(em),
    nm = [9, 13, 27, 32],
    Fl = g && "CompositionEvent" in window,
    ao = null;
  g && "documentMode" in document && (ao = document.documentMode);
  var rm = g && "TextEvent" in window && !ao,
    pc = g && (!Fl || (ao && 8 < ao && 11 >= ao)),
    mc = " ",
    hc = !1;
  function gc(e, t) {
    switch (e) {
      case "keyup":
        return nm.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function yc(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var hr = !1;
  function om(e, t) {
    switch (e) {
      case "compositionend":
        return yc(t);
      case "keypress":
        return t.which !== 32 ? null : ((hc = !0), mc);
      case "textInput":
        return (e = t.data), e === mc && hc ? null : e;
      default:
        return null;
    }
  }
  function sm(e, t) {
    if (hr)
      return e === "compositionend" || (!Fl && gc(e, t))
        ? ((e = ic()), (ss = Ol = jn = null), (hr = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return pc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var lm = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function xc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!lm[e.type] : t === "textarea";
  }
  function vc(e, t, n, r) {
    he(r),
      (t = ps(t, "onChange")),
      0 < t.length &&
        ((n = new Il("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t }));
  }
  var io = null,
    co = null;
  function am(e) {
    Mc(e, 0);
  }
  function cs(e) {
    var t = wr(e);
    if (ft(t)) return e;
  }
  function im(e, t) {
    if (e === "change") return t;
  }
  var wc = !1;
  if (g) {
    var Bl;
    if (g) {
      var Ul = "oninput" in document;
      if (!Ul) {
        var bc = document.createElement("div");
        bc.setAttribute("oninput", "return;"),
          (Ul = typeof bc.oninput == "function");
      }
      Bl = Ul;
    } else Bl = !1;
    wc = Bl && (!document.documentMode || 9 < document.documentMode);
  }
  function Nc() {
    io && (io.detachEvent("onpropertychange", Sc), (co = io = null));
  }
  function Sc(e) {
    if (e.propertyName === "value" && cs(co)) {
      var t = [];
      vc(t, co, e, At(e)), Ve(am, t);
    }
  }
  function cm(e, t, n) {
    e === "focusin"
      ? (Nc(), (io = t), (co = n), io.attachEvent("onpropertychange", Sc))
      : e === "focusout" && Nc();
  }
  function um(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return cs(co);
  }
  function dm(e, t) {
    if (e === "click") return cs(t);
  }
  function fm(e, t) {
    if (e === "input" || e === "change") return cs(t);
  }
  function pm(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Ft = typeof Object.is == "function" ? Object.is : pm;
  function uo(e, t) {
    if (Ft(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var a = n[r];
      if (!v.call(t, a) || !Ft(e[a], t[a])) return !1;
    }
    return !0;
  }
  function kc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function jc(e, t) {
    var n = kc(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (((r = e + n.textContent.length), e <= t && r >= t))
          return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = kc(n);
    }
  }
  function Ec(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
        ? Ec(e, t.parentNode)
        : "contains" in e
        ? e.contains(t)
        : e.compareDocumentPosition
        ? !!(e.compareDocumentPosition(t) & 16)
        : !1
      : !1;
  }
  function Cc() {
    for (var e = window, t = ur(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ur(e.document);
    }
    return t;
  }
  function Hl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function mm(e) {
    var t = Cc(),
      n = e.focusedElem,
      r = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      Ec(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && Hl(n)) {
        if (
          ((t = r.start),
          (e = r.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          (n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var a = n.textContent.length,
            i = Math.min(r.start, a);
          (r = r.end === void 0 ? i : Math.min(r.end, a)),
            !e.extend && i > r && ((a = r), (r = i), (i = a)),
            (a = jc(n, i));
          var p = jc(n, r);
          a &&
            p &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== a.node ||
              e.anchorOffset !== a.offset ||
              e.focusNode !== p.node ||
              e.focusOffset !== p.offset) &&
            ((t = t.createRange()),
            t.setStart(a.node, a.offset),
            e.removeAllRanges(),
            i > r
              ? (e.addRange(t), e.extend(p.node, p.offset))
              : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        (e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top);
    }
  }
  var hm = g && "documentMode" in document && 11 >= document.documentMode,
    gr = null,
    Vl = null,
    fo = null,
    Wl = !1;
  function _c(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Wl ||
      gr == null ||
      gr !== ur(r) ||
      ((r = gr),
      "selectionStart" in r && Hl(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (fo && uo(fo, r)) ||
        ((fo = r),
        (r = ps(Vl, "onSelect")),
        0 < r.length &&
          ((t = new Il("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = gr))));
  }
  function us(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var yr = {
      animationend: us("Animation", "AnimationEnd"),
      animationiteration: us("Animation", "AnimationIteration"),
      animationstart: us("Animation", "AnimationStart"),
      transitionend: us("Transition", "TransitionEnd"),
    },
    $l = {},
    Rc = {};
  g &&
    ((Rc = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete yr.animationend.animation,
      delete yr.animationiteration.animation,
      delete yr.animationstart.animation),
    "TransitionEvent" in window || delete yr.transitionend.transition);
  function ds(e) {
    if ($l[e]) return $l[e];
    if (!yr[e]) return e;
    var t = yr[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in Rc) return ($l[e] = t[n]);
    return e;
  }
  var Ac = ds("animationend"),
    Pc = ds("animationiteration"),
    Tc = ds("animationstart"),
    Oc = ds("transitionend"),
    Ic = new Map(),
    zc =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  function En(e, t) {
    Ic.set(e, t), f(t, [e]);
  }
  for (var Ql = 0; Ql < zc.length; Ql++) {
    var ql = zc[Ql],
      gm = ql.toLowerCase(),
      ym = ql[0].toUpperCase() + ql.slice(1);
    En(gm, "on" + ym);
  }
  En(Ac, "onAnimationEnd"),
    En(Pc, "onAnimationIteration"),
    En(Tc, "onAnimationStart"),
    En("dblclick", "onDoubleClick"),
    En("focusin", "onFocus"),
    En("focusout", "onBlur"),
    En(Oc, "onTransitionEnd"),
    m("onMouseEnter", ["mouseout", "mouseover"]),
    m("onMouseLeave", ["mouseout", "mouseover"]),
    m("onPointerEnter", ["pointerout", "pointerover"]),
    m("onPointerLeave", ["pointerout", "pointerover"]),
    f(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    f(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    f(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    f(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    f(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var po =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    xm = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(po)
    );
  function Dc(e, t, n) {
    var r = e.type || "unknown-event";
    (e.currentTarget = n), gp(r, t, void 0, e), (e.currentTarget = null);
  }
  function Mc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        a = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var p = r.length - 1; 0 <= p; p--) {
            var x = r[p],
              b = x.instance,
              C = x.currentTarget;
            if (((x = x.listener), b !== i && a.isPropagationStopped()))
              break e;
            Dc(a, x, C), (i = b);
          }
        else
          for (p = 0; p < r.length; p++) {
            if (
              ((x = r[p]),
              (b = x.instance),
              (C = x.currentTarget),
              (x = x.listener),
              b !== i && a.isPropagationStopped())
            )
              break e;
            Dc(a, x, C), (i = b);
          }
      }
    }
    if (Zr) throw ((e = kl), (Zr = !1), (kl = null), e);
  }
  function Te(e, t) {
    var n = t[ta];
    n === void 0 && (n = t[ta] = new Set());
    var r = e + "__bubble";
    n.has(r) || (Lc(t, e, 2, !1), n.add(r));
  }
  function Gl(e, t, n) {
    var r = 0;
    t && (r |= 4), Lc(n, e, r, t);
  }
  var fs = "_reactListening" + Math.random().toString(36).slice(2);
  function mo(e) {
    if (!e[fs]) {
      (e[fs] = !0),
        u.forEach(function (n) {
          n !== "selectionchange" && (xm.has(n) || Gl(n, !1, e), Gl(n, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[fs] || ((t[fs] = !0), Gl("selectionchange", !1, t));
    }
  }
  function Lc(e, t, n, r) {
    switch (ac(t)) {
      case 1:
        var a = Tp;
        break;
      case 4:
        a = Op;
        break;
      default:
        a = Pl;
    }
    (n = a.bind(null, t, n, e)),
      (a = void 0),
      !vn ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (a = !0),
      r
        ? a !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: a })
          : e.addEventListener(t, n, !0)
        : a !== void 0
        ? e.addEventListener(t, n, { passive: a })
        : e.addEventListener(t, n, !1);
  }
  function Yl(e, t, n, r, a) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (;;) {
        if (r === null) return;
        var p = r.tag;
        if (p === 3 || p === 4) {
          var x = r.stateNode.containerInfo;
          if (x === a || (x.nodeType === 8 && x.parentNode === a)) break;
          if (p === 4)
            for (p = r.return; p !== null; ) {
              var b = p.tag;
              if (
                (b === 3 || b === 4) &&
                ((b = p.stateNode.containerInfo),
                b === a || (b.nodeType === 8 && b.parentNode === a))
              )
                return;
              p = p.return;
            }
          for (; x !== null; ) {
            if (((p = qn(x)), p === null)) return;
            if (((b = p.tag), b === 5 || b === 6)) {
              r = i = p;
              continue e;
            }
            x = x.parentNode;
          }
        }
        r = r.return;
      }
    Ve(function () {
      var C = i,
        B = At(n),
        H = [];
      e: {
        var M = Ic.get(e);
        if (M !== void 0) {
          var Z = Il,
            X = e;
          switch (e) {
            case "keypress":
              if (ls(n) === 0) break e;
            case "keydown":
            case "keyup":
              Z = Gp;
              break;
            case "focusin":
              (X = "focus"), (Z = Ml);
              break;
            case "focusout":
              (X = "blur"), (Z = Ml);
              break;
            case "beforeblur":
            case "afterblur":
              Z = Ml;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Z = uc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Z = Dp;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Z = Zp;
              break;
            case Ac:
            case Pc:
            case Tc:
              Z = Fp;
              break;
            case Oc:
              Z = Xp;
              break;
            case "scroll":
              Z = Ip;
              break;
            case "wheel":
              Z = tm;
              break;
            case "copy":
            case "cut":
            case "paste":
              Z = Up;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Z = fc;
          }
          var se = (t & 4) !== 0,
            Ue = !se && e === "scroll",
            k = se ? (M !== null ? M + "Capture" : null) : M;
          se = [];
          for (var N = C, E; N !== null; ) {
            E = N;
            var W = E.stateNode;
            if (
              (E.tag === 5 &&
                W !== null &&
                ((E = W),
                k !== null &&
                  ((W = Ye(N, k)), W != null && se.push(ho(N, W, E)))),
              Ue)
            )
              break;
            N = N.return;
          }
          0 < se.length &&
            ((M = new Z(M, X, null, n, B)),
            H.push({ event: M, listeners: se }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((M = e === "mouseover" || e === "pointerover"),
            (Z = e === "mouseout" || e === "pointerout"),
            M &&
              n !== $n &&
              (X = n.relatedTarget || n.fromElement) &&
              (qn(X) || X[rn]))
          )
            break e;
          if (
            (Z || M) &&
            ((M =
              B.window === B
                ? B
                : (M = B.ownerDocument)
                ? M.defaultView || M.parentWindow
                : window),
            Z
              ? ((X = n.relatedTarget || n.toElement),
                (Z = C),
                (X = X ? qn(X) : null),
                X !== null &&
                  ((Ue = Qn(X)), X !== Ue || (X.tag !== 5 && X.tag !== 6)) &&
                  (X = null))
              : ((Z = null), (X = C)),
            Z !== X)
          ) {
            if (
              ((se = uc),
              (W = "onMouseLeave"),
              (k = "onMouseEnter"),
              (N = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((se = fc),
                (W = "onPointerLeave"),
                (k = "onPointerEnter"),
                (N = "pointer")),
              (Ue = Z == null ? M : wr(Z)),
              (E = X == null ? M : wr(X)),
              (M = new se(W, N + "leave", Z, n, B)),
              (M.target = Ue),
              (M.relatedTarget = E),
              (W = null),
              qn(B) === C &&
                ((se = new se(k, N + "enter", X, n, B)),
                (se.target = E),
                (se.relatedTarget = Ue),
                (W = se)),
              (Ue = W),
              Z && X)
            )
              t: {
                for (se = Z, k = X, N = 0, E = se; E; E = xr(E)) N++;
                for (E = 0, W = k; W; W = xr(W)) E++;
                for (; 0 < N - E; ) (se = xr(se)), N--;
                for (; 0 < E - N; ) (k = xr(k)), E--;
                for (; N--; ) {
                  if (se === k || (k !== null && se === k.alternate)) break t;
                  (se = xr(se)), (k = xr(k));
                }
                se = null;
              }
            else se = null;
            Z !== null && Fc(H, M, Z, se, !1),
              X !== null && Ue !== null && Fc(H, Ue, X, se, !0);
          }
        }
        e: {
          if (
            ((M = C ? wr(C) : window),
            (Z = M.nodeName && M.nodeName.toLowerCase()),
            Z === "select" || (Z === "input" && M.type === "file"))
          )
            var ae = im;
          else if (xc(M))
            if (wc) ae = fm;
            else {
              ae = um;
              var ue = cm;
            }
          else
            (Z = M.nodeName) &&
              Z.toLowerCase() === "input" &&
              (M.type === "checkbox" || M.type === "radio") &&
              (ae = dm);
          if (ae && (ae = ae(e, C))) {
            vc(H, ae, n, B);
            break e;
          }
          ue && ue(e, M, C),
            e === "focusout" &&
              (ue = M._wrapperState) &&
              ue.controlled &&
              M.type === "number" &&
              St(M, "number", M.value);
        }
        switch (((ue = C ? wr(C) : window), e)) {
          case "focusin":
            (xc(ue) || ue.contentEditable === "true") &&
              ((gr = ue), (Vl = C), (fo = null));
            break;
          case "focusout":
            fo = Vl = gr = null;
            break;
          case "mousedown":
            Wl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (Wl = !1), _c(H, n, B);
            break;
          case "selectionchange":
            if (hm) break;
          case "keydown":
          case "keyup":
            _c(H, n, B);
        }
        var de;
        if (Fl)
          e: {
            switch (e) {
              case "compositionstart":
                var me = "onCompositionStart";
                break e;
              case "compositionend":
                me = "onCompositionEnd";
                break e;
              case "compositionupdate":
                me = "onCompositionUpdate";
                break e;
            }
            me = void 0;
          }
        else
          hr
            ? gc(e, n) && (me = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (me = "onCompositionStart");
        me &&
          (pc &&
            n.locale !== "ko" &&
            (hr || me !== "onCompositionStart"
              ? me === "onCompositionEnd" && hr && (de = ic())
              : ((jn = B),
                (Ol = "value" in jn ? jn.value : jn.textContent),
                (hr = !0))),
          (ue = ps(C, me)),
          0 < ue.length &&
            ((me = new dc(me, e, null, n, B)),
            H.push({ event: me, listeners: ue }),
            de
              ? (me.data = de)
              : ((de = yc(n)), de !== null && (me.data = de)))),
          (de = rm ? om(e, n) : sm(e, n)) &&
            ((C = ps(C, "onBeforeInput")),
            0 < C.length &&
              ((B = new dc("onBeforeInput", "beforeinput", null, n, B)),
              H.push({ event: B, listeners: C }),
              (B.data = de)));
      }
      Mc(H, t);
    });
  }
  function ho(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ps(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var a = e,
        i = a.stateNode;
      a.tag === 5 &&
        i !== null &&
        ((a = i),
        (i = Ye(e, n)),
        i != null && r.unshift(ho(e, i, a)),
        (i = Ye(e, t)),
        i != null && r.push(ho(e, i, a))),
        (e = e.return);
    }
    return r;
  }
  function xr(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Fc(e, t, n, r, a) {
    for (var i = t._reactName, p = []; n !== null && n !== r; ) {
      var x = n,
        b = x.alternate,
        C = x.stateNode;
      if (b !== null && b === r) break;
      x.tag === 5 &&
        C !== null &&
        ((x = C),
        a
          ? ((b = Ye(n, i)), b != null && p.unshift(ho(n, b, x)))
          : a || ((b = Ye(n, i)), b != null && p.push(ho(n, b, x)))),
        (n = n.return);
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var vm = /\r\n?/g,
    wm = /\u0000|\uFFFD/g;
  function Bc(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        vm,
        `
`
      )
      .replace(wm, "");
  }
  function ms(e, t, n) {
    if (((t = Bc(t)), Bc(e) !== t && n)) throw Error(s(425));
  }
  function hs() {}
  var Jl = null,
    Zl = null;
  function Kl(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Xl = typeof setTimeout == "function" ? setTimeout : void 0,
    bm = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Uc = typeof Promise == "function" ? Promise : void 0,
    Nm =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Uc < "u"
        ? function (e) {
            return Uc.resolve(null).then(e).catch(Sm);
          }
        : Xl;
  function Sm(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function ea(e, t) {
    var n = t,
      r = 0;
    do {
      var a = n.nextSibling;
      if ((e.removeChild(n), a && a.nodeType === 8))
        if (((n = a.data), n === "/$")) {
          if (r === 0) {
            e.removeChild(a), oo(t);
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = a;
    } while (n);
    oo(t);
  }
  function Cn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Hc(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var vr = Math.random().toString(36).slice(2),
    Gt = "__reactFiber$" + vr,
    go = "__reactProps$" + vr,
    rn = "__reactContainer$" + vr,
    ta = "__reactEvents$" + vr,
    km = "__reactListeners$" + vr,
    jm = "__reactHandles$" + vr;
  function qn(e) {
    var t = e[Gt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[rn] || n[Gt])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = Hc(e); e !== null; ) {
            if ((n = e[Gt])) return n;
            e = Hc(e);
          }
        return t;
      }
      (e = n), (n = e.parentNode);
    }
    return null;
  }
  function yo(e) {
    return (
      (e = e[Gt] || e[rn]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function wr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function gs(e) {
    return e[go] || null;
  }
  var na = [],
    br = -1;
  function _n(e) {
    return { current: e };
  }
  function Oe(e) {
    0 > br || ((e.current = na[br]), (na[br] = null), br--);
  }
  function Pe(e, t) {
    br++, (na[br] = e.current), (e.current = t);
  }
  var Rn = {},
    st = _n(Rn),
    pt = _n(!1),
    Gn = Rn;
  function Nr(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Rn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
    var a = {},
      i;
    for (i in n) a[i] = t[i];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = a)),
      a
    );
  }
  function mt(e) {
    return (e = e.childContextTypes), e != null;
  }
  function ys() {
    Oe(pt), Oe(st);
  }
  function Vc(e, t, n) {
    if (st.current !== Rn) throw Error(s(168));
    Pe(st, t), Pe(pt, n);
  }
  function Wc(e, t, n) {
    var r = e.stateNode;
    if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var a in r) if (!(a in t)) throw Error(s(108, ce(e) || "Unknown", a));
    return $({}, n, r);
  }
  function xs(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        Rn),
      (Gn = st.current),
      Pe(st, e),
      Pe(pt, pt.current),
      !0
    );
  }
  function $c(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n
      ? ((e = Wc(e, t, Gn)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        Oe(pt),
        Oe(st),
        Pe(st, e))
      : Oe(pt),
      Pe(pt, n);
  }
  var on = null,
    vs = !1,
    ra = !1;
  function Qc(e) {
    on === null ? (on = [e]) : on.push(e);
  }
  function Em(e) {
    (vs = !0), Qc(e);
  }
  function An() {
    if (!ra && on !== null) {
      ra = !0;
      var e = 0,
        t = ke;
      try {
        var n = on;
        for (ke = 1; e < n.length; e++) {
          var r = n[e];
          do r = r(!0);
          while (r !== null);
        }
        (on = null), (vs = !1);
      } catch (a) {
        throw (on !== null && (on = on.slice(e + 1)), Gi(jl, An), a);
      } finally {
        (ke = t), (ra = !1);
      }
    }
    return null;
  }
  var Sr = [],
    kr = 0,
    ws = null,
    bs = 0,
    Tt = [],
    Ot = 0,
    Yn = null,
    sn = 1,
    ln = "";
  function Jn(e, t) {
    (Sr[kr++] = bs), (Sr[kr++] = ws), (ws = e), (bs = t);
  }
  function qc(e, t, n) {
    (Tt[Ot++] = sn), (Tt[Ot++] = ln), (Tt[Ot++] = Yn), (Yn = e);
    var r = sn;
    e = ln;
    var a = 32 - Lt(r) - 1;
    (r &= ~(1 << a)), (n += 1);
    var i = 32 - Lt(t) + a;
    if (30 < i) {
      var p = a - (a % 5);
      (i = (r & ((1 << p) - 1)).toString(32)),
        (r >>= p),
        (a -= p),
        (sn = (1 << (32 - Lt(t) + a)) | (n << a) | r),
        (ln = i + e);
    } else (sn = (1 << i) | (n << a) | r), (ln = e);
  }
  function oa(e) {
    e.return !== null && (Jn(e, 1), qc(e, 1, 0));
  }
  function sa(e) {
    for (; e === ws; )
      (ws = Sr[--kr]), (Sr[kr] = null), (bs = Sr[--kr]), (Sr[kr] = null);
    for (; e === Yn; )
      (Yn = Tt[--Ot]),
        (Tt[Ot] = null),
        (ln = Tt[--Ot]),
        (Tt[Ot] = null),
        (sn = Tt[--Ot]),
        (Tt[Ot] = null);
  }
  var Et = null,
    Ct = null,
    Ie = !1,
    Bt = null;
  function Gc(e, t) {
    var n = Mt(5, null, null, 0);
    (n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
  }
  function Yc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (Et = e), (Ct = Cn(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (Et = e), (Ct = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = Yn !== null ? { id: sn, overflow: ln } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = Mt(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (Et = e),
              (Ct = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function la(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function aa(e) {
    if (Ie) {
      var t = Ct;
      if (t) {
        var n = t;
        if (!Yc(e, t)) {
          if (la(e)) throw Error(s(418));
          t = Cn(n.nextSibling);
          var r = Et;
          t && Yc(e, t)
            ? Gc(r, n)
            : ((e.flags = (e.flags & -4097) | 2), (Ie = !1), (Et = e));
        }
      } else {
        if (la(e)) throw Error(s(418));
        (e.flags = (e.flags & -4097) | 2), (Ie = !1), (Et = e);
      }
    }
  }
  function Jc(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;

    )
      e = e.return;
    Et = e;
  }
  function Ns(e) {
    if (e !== Et) return !1;
    if (!Ie) return Jc(e), (Ie = !0), !1;
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !Kl(e.type, e.memoizedProps))),
      t && (t = Ct))
    ) {
      if (la(e)) throw (Zc(), Error(s(418)));
      for (; t; ) Gc(e, t), (t = Cn(t.nextSibling));
    }
    if ((Jc(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Ct = Cn(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        Ct = null;
      }
    } else Ct = Et ? Cn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Zc() {
    for (var e = Ct; e; ) e = Cn(e.nextSibling);
  }
  function jr() {
    (Ct = Et = null), (Ie = !1);
  }
  function ia(e) {
    Bt === null ? (Bt = [e]) : Bt.push(e);
  }
  var Cm = U.ReactCurrentBatchConfig;
  function xo(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var a = r,
          i = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === i
          ? t.ref
          : ((t = function (p) {
              var x = a.refs;
              p === null ? delete x[i] : (x[i] = p);
            }),
            (t._stringRef = i),
            t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function Ss(e, t) {
    throw (
      ((e = Object.prototype.toString.call(t)),
      Error(
        s(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e
        )
      ))
    );
  }
  function Kc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Xc(e) {
    function t(k, N) {
      if (e) {
        var E = k.deletions;
        E === null ? ((k.deletions = [N]), (k.flags |= 16)) : E.push(N);
      }
    }
    function n(k, N) {
      if (!e) return null;
      for (; N !== null; ) t(k, N), (N = N.sibling);
      return null;
    }
    function r(k, N) {
      for (k = new Map(); N !== null; )
        N.key !== null ? k.set(N.key, N) : k.set(N.index, N), (N = N.sibling);
      return k;
    }
    function a(k, N) {
      return (k = Ln(k, N)), (k.index = 0), (k.sibling = null), k;
    }
    function i(k, N, E) {
      return (
        (k.index = E),
        e
          ? ((E = k.alternate),
            E !== null
              ? ((E = E.index), E < N ? ((k.flags |= 2), N) : E)
              : ((k.flags |= 2), N))
          : ((k.flags |= 1048576), N)
      );
    }
    function p(k) {
      return e && k.alternate === null && (k.flags |= 2), k;
    }
    function x(k, N, E, W) {
      return N === null || N.tag !== 6
        ? ((N = Xa(E, k.mode, W)), (N.return = k), N)
        : ((N = a(N, E)), (N.return = k), N);
    }
    function b(k, N, E, W) {
      var ae = E.type;
      return ae === le
        ? B(k, N, E.props.children, W, E.key)
        : N !== null &&
          (N.elementType === ae ||
            (typeof ae == "object" &&
              ae !== null &&
              ae.$$typeof === oe &&
              Kc(ae) === N.type))
        ? ((W = a(N, E.props)), (W.ref = xo(k, N, E)), (W.return = k), W)
        : ((W = qs(E.type, E.key, E.props, null, k.mode, W)),
          (W.ref = xo(k, N, E)),
          (W.return = k),
          W);
    }
    function C(k, N, E, W) {
      return N === null ||
        N.tag !== 4 ||
        N.stateNode.containerInfo !== E.containerInfo ||
        N.stateNode.implementation !== E.implementation
        ? ((N = ei(E, k.mode, W)), (N.return = k), N)
        : ((N = a(N, E.children || [])), (N.return = k), N);
    }
    function B(k, N, E, W, ae) {
      return N === null || N.tag !== 7
        ? ((N = or(E, k.mode, W, ae)), (N.return = k), N)
        : ((N = a(N, E)), (N.return = k), N);
    }
    function H(k, N, E) {
      if ((typeof N == "string" && N !== "") || typeof N == "number")
        return (N = Xa("" + N, k.mode, E)), (N.return = k), N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case O:
            return (
              (E = qs(N.type, N.key, N.props, null, k.mode, E)),
              (E.ref = xo(k, null, N)),
              (E.return = k),
              E
            );
          case Q:
            return (N = ei(N, k.mode, E)), (N.return = k), N;
          case oe:
            var W = N._init;
            return H(k, W(N._payload), E);
        }
        if (Hn(N) || ne(N))
          return (N = or(N, k.mode, E, null)), (N.return = k), N;
        Ss(k, N);
      }
      return null;
    }
    function M(k, N, E, W) {
      var ae = N !== null ? N.key : null;
      if ((typeof E == "string" && E !== "") || typeof E == "number")
        return ae !== null ? null : x(k, N, "" + E, W);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case O:
            return E.key === ae ? b(k, N, E, W) : null;
          case Q:
            return E.key === ae ? C(k, N, E, W) : null;
          case oe:
            return (ae = E._init), M(k, N, ae(E._payload), W);
        }
        if (Hn(E) || ne(E)) return ae !== null ? null : B(k, N, E, W, null);
        Ss(k, E);
      }
      return null;
    }
    function Z(k, N, E, W, ae) {
      if ((typeof W == "string" && W !== "") || typeof W == "number")
        return (k = k.get(E) || null), x(N, k, "" + W, ae);
      if (typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case O:
            return (
              (k = k.get(W.key === null ? E : W.key) || null), b(N, k, W, ae)
            );
          case Q:
            return (
              (k = k.get(W.key === null ? E : W.key) || null), C(N, k, W, ae)
            );
          case oe:
            var ue = W._init;
            return Z(k, N, E, ue(W._payload), ae);
        }
        if (Hn(W) || ne(W)) return (k = k.get(E) || null), B(N, k, W, ae, null);
        Ss(N, W);
      }
      return null;
    }
    function X(k, N, E, W) {
      for (
        var ae = null, ue = null, de = N, me = (N = 0), Ke = null;
        de !== null && me < E.length;
        me++
      ) {
        de.index > me ? ((Ke = de), (de = null)) : (Ke = de.sibling);
        var Se = M(k, de, E[me], W);
        if (Se === null) {
          de === null && (de = Ke);
          break;
        }
        e && de && Se.alternate === null && t(k, de),
          (N = i(Se, N, me)),
          ue === null ? (ae = Se) : (ue.sibling = Se),
          (ue = Se),
          (de = Ke);
      }
      if (me === E.length) return n(k, de), Ie && Jn(k, me), ae;
      if (de === null) {
        for (; me < E.length; me++)
          (de = H(k, E[me], W)),
            de !== null &&
              ((N = i(de, N, me)),
              ue === null ? (ae = de) : (ue.sibling = de),
              (ue = de));
        return Ie && Jn(k, me), ae;
      }
      for (de = r(k, de); me < E.length; me++)
        (Ke = Z(de, k, me, E[me], W)),
          Ke !== null &&
            (e &&
              Ke.alternate !== null &&
              de.delete(Ke.key === null ? me : Ke.key),
            (N = i(Ke, N, me)),
            ue === null ? (ae = Ke) : (ue.sibling = Ke),
            (ue = Ke));
      return (
        e &&
          de.forEach(function (Fn) {
            return t(k, Fn);
          }),
        Ie && Jn(k, me),
        ae
      );
    }
    function se(k, N, E, W) {
      var ae = ne(E);
      if (typeof ae != "function") throw Error(s(150));
      if (((E = ae.call(E)), E == null)) throw Error(s(151));
      for (
        var ue = (ae = null), de = N, me = (N = 0), Ke = null, Se = E.next();
        de !== null && !Se.done;
        me++, Se = E.next()
      ) {
        de.index > me ? ((Ke = de), (de = null)) : (Ke = de.sibling);
        var Fn = M(k, de, Se.value, W);
        if (Fn === null) {
          de === null && (de = Ke);
          break;
        }
        e && de && Fn.alternate === null && t(k, de),
          (N = i(Fn, N, me)),
          ue === null ? (ae = Fn) : (ue.sibling = Fn),
          (ue = Fn),
          (de = Ke);
      }
      if (Se.done) return n(k, de), Ie && Jn(k, me), ae;
      if (de === null) {
        for (; !Se.done; me++, Se = E.next())
          (Se = H(k, Se.value, W)),
            Se !== null &&
              ((N = i(Se, N, me)),
              ue === null ? (ae = Se) : (ue.sibling = Se),
              (ue = Se));
        return Ie && Jn(k, me), ae;
      }
      for (de = r(k, de); !Se.done; me++, Se = E.next())
        (Se = Z(de, k, me, Se.value, W)),
          Se !== null &&
            (e &&
              Se.alternate !== null &&
              de.delete(Se.key === null ? me : Se.key),
            (N = i(Se, N, me)),
            ue === null ? (ae = Se) : (ue.sibling = Se),
            (ue = Se));
      return (
        e &&
          de.forEach(function (lh) {
            return t(k, lh);
          }),
        Ie && Jn(k, me),
        ae
      );
    }
    function Ue(k, N, E, W) {
      if (
        (typeof E == "object" &&
          E !== null &&
          E.type === le &&
          E.key === null &&
          (E = E.props.children),
        typeof E == "object" && E !== null)
      ) {
        switch (E.$$typeof) {
          case O:
            e: {
              for (var ae = E.key, ue = N; ue !== null; ) {
                if (ue.key === ae) {
                  if (((ae = E.type), ae === le)) {
                    if (ue.tag === 7) {
                      n(k, ue.sibling),
                        (N = a(ue, E.props.children)),
                        (N.return = k),
                        (k = N);
                      break e;
                    }
                  } else if (
                    ue.elementType === ae ||
                    (typeof ae == "object" &&
                      ae !== null &&
                      ae.$$typeof === oe &&
                      Kc(ae) === ue.type)
                  ) {
                    n(k, ue.sibling),
                      (N = a(ue, E.props)),
                      (N.ref = xo(k, ue, E)),
                      (N.return = k),
                      (k = N);
                    break e;
                  }
                  n(k, ue);
                  break;
                } else t(k, ue);
                ue = ue.sibling;
              }
              E.type === le
                ? ((N = or(E.props.children, k.mode, W, E.key)),
                  (N.return = k),
                  (k = N))
                : ((W = qs(E.type, E.key, E.props, null, k.mode, W)),
                  (W.ref = xo(k, N, E)),
                  (W.return = k),
                  (k = W));
            }
            return p(k);
          case Q:
            e: {
              for (ue = E.key; N !== null; ) {
                if (N.key === ue)
                  if (
                    N.tag === 4 &&
                    N.stateNode.containerInfo === E.containerInfo &&
                    N.stateNode.implementation === E.implementation
                  ) {
                    n(k, N.sibling),
                      (N = a(N, E.children || [])),
                      (N.return = k),
                      (k = N);
                    break e;
                  } else {
                    n(k, N);
                    break;
                  }
                else t(k, N);
                N = N.sibling;
              }
              (N = ei(E, k.mode, W)), (N.return = k), (k = N);
            }
            return p(k);
          case oe:
            return (ue = E._init), Ue(k, N, ue(E._payload), W);
        }
        if (Hn(E)) return X(k, N, E, W);
        if (ne(E)) return se(k, N, E, W);
        Ss(k, E);
      }
      return (typeof E == "string" && E !== "") || typeof E == "number"
        ? ((E = "" + E),
          N !== null && N.tag === 6
            ? (n(k, N.sibling), (N = a(N, E)), (N.return = k), (k = N))
            : (n(k, N), (N = Xa(E, k.mode, W)), (N.return = k), (k = N)),
          p(k))
        : n(k, N);
    }
    return Ue;
  }
  var Er = Xc(!0),
    eu = Xc(!1),
    ks = _n(null),
    js = null,
    Cr = null,
    ca = null;
  function ua() {
    ca = Cr = js = null;
  }
  function da(e) {
    var t = ks.current;
    Oe(ks), (e._currentValue = t);
  }
  function fa(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
          : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function _r(e, t) {
    (js = e),
      (ca = Cr = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && (ht = !0), (e.firstContext = null));
  }
  function It(e) {
    var t = e._currentValue;
    if (ca !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), Cr === null)) {
        if (js === null) throw Error(s(308));
        (Cr = e), (js.dependencies = { lanes: 0, firstContext: e });
      } else Cr = Cr.next = e;
    return t;
  }
  var Zn = null;
  function pa(e) {
    Zn === null ? (Zn = [e]) : Zn.push(e);
  }
  function tu(e, t, n, r) {
    var a = t.interleaved;
    return (
      a === null ? ((n.next = n), pa(t)) : ((n.next = a.next), (a.next = n)),
      (t.interleaved = n),
      an(e, r)
    );
  }
  function an(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
      (e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return);
    return n.tag === 3 ? n.stateNode : null;
  }
  var Pn = !1;
  function ma(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function nu(e, t) {
    (e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        });
  }
  function cn(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Tn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (Ne & 2) !== 0)) {
      var a = r.pending;
      return (
        a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
        (r.pending = t),
        an(e, n)
      );
    }
    return (
      (a = r.interleaved),
      a === null ? ((t.next = t), pa(r)) : ((t.next = a.next), (a.next = t)),
      (r.interleaved = t),
      an(e, n)
    );
  }
  function Es(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var r = t.lanes;
      (r &= e.pendingLanes), (n |= r), (t.lanes = n), _l(e, n);
    }
  }
  function ru(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var a = null,
        i = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var p = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          i === null ? (a = i = p) : (i = i.next = p), (n = n.next);
        } while (n !== null);
        i === null ? (a = i = t) : (i = i.next = t);
      } else a = i = t;
      (n = {
        baseState: r.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: i,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = n);
      return;
    }
    (e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t);
  }
  function Cs(e, t, n, r) {
    var a = e.updateQueue;
    Pn = !1;
    var i = a.firstBaseUpdate,
      p = a.lastBaseUpdate,
      x = a.shared.pending;
    if (x !== null) {
      a.shared.pending = null;
      var b = x,
        C = b.next;
      (b.next = null), p === null ? (i = C) : (p.next = C), (p = b);
      var B = e.alternate;
      B !== null &&
        ((B = B.updateQueue),
        (x = B.lastBaseUpdate),
        x !== p &&
          (x === null ? (B.firstBaseUpdate = C) : (x.next = C),
          (B.lastBaseUpdate = b)));
    }
    if (i !== null) {
      var H = a.baseState;
      (p = 0), (B = C = b = null), (x = i);
      do {
        var M = x.lane,
          Z = x.eventTime;
        if ((r & M) === M) {
          B !== null &&
            (B = B.next =
              {
                eventTime: Z,
                lane: 0,
                tag: x.tag,
                payload: x.payload,
                callback: x.callback,
                next: null,
              });
          e: {
            var X = e,
              se = x;
            switch (((M = t), (Z = n), se.tag)) {
              case 1:
                if (((X = se.payload), typeof X == "function")) {
                  H = X.call(Z, H, M);
                  break e;
                }
                H = X;
                break e;
              case 3:
                X.flags = (X.flags & -65537) | 128;
              case 0:
                if (
                  ((X = se.payload),
                  (M = typeof X == "function" ? X.call(Z, H, M) : X),
                  M == null)
                )
                  break e;
                H = $({}, H, M);
                break e;
              case 2:
                Pn = !0;
            }
          }
          x.callback !== null &&
            x.lane !== 0 &&
            ((e.flags |= 64),
            (M = a.effects),
            M === null ? (a.effects = [x]) : M.push(x));
        } else
          (Z = {
            eventTime: Z,
            lane: M,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null,
          }),
            B === null ? ((C = B = Z), (b = H)) : (B = B.next = Z),
            (p |= M);
        if (((x = x.next), x === null)) {
          if (((x = a.shared.pending), x === null)) break;
          (M = x),
            (x = M.next),
            (M.next = null),
            (a.lastBaseUpdate = M),
            (a.shared.pending = null);
        }
      } while (!0);
      if (
        (B === null && (b = H),
        (a.baseState = b),
        (a.firstBaseUpdate = C),
        (a.lastBaseUpdate = B),
        (t = a.shared.interleaved),
        t !== null)
      ) {
        a = t;
        do (p |= a.lane), (a = a.next);
        while (a !== t);
      } else i === null && (a.shared.lanes = 0);
      (er |= p), (e.lanes = p), (e.memoizedState = H);
    }
  }
  function ou(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var r = e[t],
          a = r.callback;
        if (a !== null) {
          if (((r.callback = null), (r = n), typeof a != "function"))
            throw Error(s(191, a));
          a.call(r);
        }
      }
  }
  var vo = {},
    Yt = _n(vo),
    wo = _n(vo),
    bo = _n(vo);
  function Kn(e) {
    if (e === vo) throw Error(s(174));
    return e;
  }
  function ha(e, t) {
    switch ((Pe(bo, t), Pe(wo, e), Pe(Yt, vo), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : qr(null, "");
        break;
      default:
        (e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = qr(t, e));
    }
    Oe(Yt), Pe(Yt, t);
  }
  function Rr() {
    Oe(Yt), Oe(wo), Oe(bo);
  }
  function su(e) {
    Kn(bo.current);
    var t = Kn(Yt.current),
      n = qr(t, e.type);
    t !== n && (Pe(wo, e), Pe(Yt, n));
  }
  function ga(e) {
    wo.current === e && (Oe(Yt), Oe(wo));
  }
  var De = _n(0);
  function _s(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  var ya = [];
  function xa() {
    for (var e = 0; e < ya.length; e++)
      ya[e]._workInProgressVersionPrimary = null;
    ya.length = 0;
  }
  var Rs = U.ReactCurrentDispatcher,
    va = U.ReactCurrentBatchConfig,
    Xn = 0,
    Me = null,
    Qe = null,
    Je = null,
    As = !1,
    No = !1,
    So = 0,
    _m = 0;
  function lt() {
    throw Error(s(321));
  }
  function wa(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Ft(e[n], t[n])) return !1;
    return !0;
  }
  function ba(e, t, n, r, a, i) {
    if (
      ((Xn = i),
      (Me = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (Rs.current = e === null || e.memoizedState === null ? Tm : Om),
      (e = n(r, a)),
      No)
    ) {
      i = 0;
      do {
        if (((No = !1), (So = 0), 25 <= i)) throw Error(s(301));
        (i += 1),
          (Je = Qe = null),
          (t.updateQueue = null),
          (Rs.current = Im),
          (e = n(r, a));
      } while (No);
    }
    if (
      ((Rs.current = Os),
      (t = Qe !== null && Qe.next !== null),
      (Xn = 0),
      (Je = Qe = Me = null),
      (As = !1),
      t)
    )
      throw Error(s(300));
    return e;
  }
  function Na() {
    var e = So !== 0;
    return (So = 0), e;
  }
  function Jt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Je === null ? (Me.memoizedState = Je = e) : (Je = Je.next = e), Je;
  }
  function zt() {
    if (Qe === null) {
      var e = Me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Qe.next;
    var t = Je === null ? Me.memoizedState : Je.next;
    if (t !== null) (Je = t), (Qe = e);
    else {
      if (e === null) throw Error(s(310));
      (Qe = e),
        (e = {
          memoizedState: Qe.memoizedState,
          baseState: Qe.baseState,
          baseQueue: Qe.baseQueue,
          queue: Qe.queue,
          next: null,
        }),
        Je === null ? (Me.memoizedState = Je = e) : (Je = Je.next = e);
    }
    return Je;
  }
  function ko(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Sa(e) {
    var t = zt(),
      n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = Qe,
      a = r.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (a !== null) {
        var p = a.next;
        (a.next = i.next), (i.next = p);
      }
      (r.baseQueue = a = i), (n.pending = null);
    }
    if (a !== null) {
      (i = a.next), (r = r.baseState);
      var x = (p = null),
        b = null,
        C = i;
      do {
        var B = C.lane;
        if ((Xn & B) === B)
          b !== null &&
            (b = b.next =
              {
                lane: 0,
                action: C.action,
                hasEagerState: C.hasEagerState,
                eagerState: C.eagerState,
                next: null,
              }),
            (r = C.hasEagerState ? C.eagerState : e(r, C.action));
        else {
          var H = {
            lane: B,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null,
          };
          b === null ? ((x = b = H), (p = r)) : (b = b.next = H),
            (Me.lanes |= B),
            (er |= B);
        }
        C = C.next;
      } while (C !== null && C !== i);
      b === null ? (p = r) : (b.next = x),
        Ft(r, t.memoizedState) || (ht = !0),
        (t.memoizedState = r),
        (t.baseState = p),
        (t.baseQueue = b),
        (n.lastRenderedState = r);
    }
    if (((e = n.interleaved), e !== null)) {
      a = e;
      do (i = a.lane), (Me.lanes |= i), (er |= i), (a = a.next);
      while (a !== e);
    } else a === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function ka(e) {
    var t = zt(),
      n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      a = n.pending,
      i = t.memoizedState;
    if (a !== null) {
      n.pending = null;
      var p = (a = a.next);
      do (i = e(i, p.action)), (p = p.next);
      while (p !== a);
      Ft(i, t.memoizedState) || (ht = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (n.lastRenderedState = i);
    }
    return [i, r];
  }
  function lu() {}
  function au(e, t) {
    var n = Me,
      r = zt(),
      a = t(),
      i = !Ft(r.memoizedState, a);
    if (
      (i && ((r.memoizedState = a), (ht = !0)),
      (r = r.queue),
      ja(uu.bind(null, n, r, e), [e]),
      r.getSnapshot !== t || i || (Je !== null && Je.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        jo(9, cu.bind(null, n, r, a, t), void 0, null),
        Ze === null)
      )
        throw Error(s(349));
      (Xn & 30) !== 0 || iu(n, t, a);
    }
    return a;
  }
  function iu(e, t, n) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = Me.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Me.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
  }
  function cu(e, t, n, r) {
    (t.value = n), (t.getSnapshot = r), du(t) && fu(e);
  }
  function uu(e, t, n) {
    return n(function () {
      du(t) && fu(e);
    });
  }
  function du(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Ft(e, n);
    } catch {
      return !0;
    }
  }
  function fu(e) {
    var t = an(e, 1);
    t !== null && Wt(t, e, 1, -1);
  }
  function pu(e) {
    var t = Jt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ko,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = Pm.bind(null, Me, e)),
      [t.memoizedState, e]
    );
  }
  function jo(e, t, n, r) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
      (t = Me.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Me.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
      e
    );
  }
  function mu() {
    return zt().memoizedState;
  }
  function Ps(e, t, n, r) {
    var a = Jt();
    (Me.flags |= e),
      (a.memoizedState = jo(1 | t, n, void 0, r === void 0 ? null : r));
  }
  function Ts(e, t, n, r) {
    var a = zt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Qe !== null) {
      var p = Qe.memoizedState;
      if (((i = p.destroy), r !== null && wa(r, p.deps))) {
        a.memoizedState = jo(t, n, i, r);
        return;
      }
    }
    (Me.flags |= e), (a.memoizedState = jo(1 | t, n, i, r));
  }
  function hu(e, t) {
    return Ps(8390656, 8, e, t);
  }
  function ja(e, t) {
    return Ts(2048, 8, e, t);
  }
  function gu(e, t) {
    return Ts(4, 2, e, t);
  }
  function yu(e, t) {
    return Ts(4, 4, e, t);
  }
  function xu(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function vu(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null), Ts(4, 4, xu.bind(null, t, e), n)
    );
  }
  function Ea() {}
  function wu(e, t) {
    var n = zt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && wa(t, r[1])
      ? r[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function bu(e, t) {
    var n = zt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && wa(t, r[1])
      ? r[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function Nu(e, t, n) {
    return (Xn & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (ht = !0)), (e.memoizedState = n))
      : (Ft(n, t) ||
          ((n = Ki()), (Me.lanes |= n), (er |= n), (e.baseState = !0)),
        t);
  }
  function Rm(e, t) {
    var n = ke;
    (ke = n !== 0 && 4 > n ? n : 4), e(!0);
    var r = va.transition;
    va.transition = {};
    try {
      e(!1), t();
    } finally {
      (ke = n), (va.transition = r);
    }
  }
  function Su() {
    return zt().memoizedState;
  }
  function Am(e, t, n) {
    var r = Dn(e);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      ku(e))
    )
      ju(t, n);
    else if (((n = tu(e, t, n, r)), n !== null)) {
      var a = dt();
      Wt(n, e, r, a), Eu(n, t, r);
    }
  }
  function Pm(e, t, n) {
    var r = Dn(e),
      a = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (ku(e)) ju(t, a);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var p = t.lastRenderedState,
            x = i(p, n);
          if (((a.hasEagerState = !0), (a.eagerState = x), Ft(x, p))) {
            var b = t.interleaved;
            b === null
              ? ((a.next = a), pa(t))
              : ((a.next = b.next), (b.next = a)),
              (t.interleaved = a);
            return;
          }
        } catch {
        } finally {
        }
      (n = tu(e, t, a, r)),
        n !== null && ((a = dt()), Wt(n, e, r, a), Eu(n, t, r));
    }
  }
  function ku(e) {
    var t = e.alternate;
    return e === Me || (t !== null && t === Me);
  }
  function ju(e, t) {
    No = As = !0;
    var n = e.pending;
    n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t);
  }
  function Eu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      (r &= e.pendingLanes), (n |= r), (t.lanes = n), _l(e, n);
    }
  }
  var Os = {
      readContext: It,
      useCallback: lt,
      useContext: lt,
      useEffect: lt,
      useImperativeHandle: lt,
      useInsertionEffect: lt,
      useLayoutEffect: lt,
      useMemo: lt,
      useReducer: lt,
      useRef: lt,
      useState: lt,
      useDebugValue: lt,
      useDeferredValue: lt,
      useTransition: lt,
      useMutableSource: lt,
      useSyncExternalStore: lt,
      useId: lt,
      unstable_isNewReconciler: !1,
    },
    Tm = {
      readContext: It,
      useCallback: function (e, t) {
        return (Jt().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: It,
      useEffect: hu,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          Ps(4194308, 4, xu.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return Ps(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return Ps(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = Jt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var r = Jt();
        return (
          (t = n !== void 0 ? n(t) : t),
          (r.memoizedState = r.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (r.queue = e),
          (e = e.dispatch = Am.bind(null, Me, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Jt();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: pu,
      useDebugValue: Ea,
      useDeferredValue: function (e) {
        return (Jt().memoizedState = e);
      },
      useTransition: function () {
        var e = pu(!1),
          t = e[0];
        return (e = Rm.bind(null, e[1])), (Jt().memoizedState = e), [t, e];
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var r = Me,
          a = Jt();
        if (Ie) {
          if (n === void 0) throw Error(s(407));
          n = n();
        } else {
          if (((n = t()), Ze === null)) throw Error(s(349));
          (Xn & 30) !== 0 || iu(r, t, n);
        }
        a.memoizedState = n;
        var i = { value: n, getSnapshot: t };
        return (
          (a.queue = i),
          hu(uu.bind(null, r, i, e), [e]),
          (r.flags |= 2048),
          jo(9, cu.bind(null, r, i, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = Jt(),
          t = Ze.identifierPrefix;
        if (Ie) {
          var n = ln,
            r = sn;
          (n = (r & ~(1 << (32 - Lt(r) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = So++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":");
        } else (n = _m++), (t = ":" + t + "r" + n.toString(32) + ":");
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    Om = {
      readContext: It,
      useCallback: wu,
      useContext: It,
      useEffect: ja,
      useImperativeHandle: vu,
      useInsertionEffect: gu,
      useLayoutEffect: yu,
      useMemo: bu,
      useReducer: Sa,
      useRef: mu,
      useState: function () {
        return Sa(ko);
      },
      useDebugValue: Ea,
      useDeferredValue: function (e) {
        var t = zt();
        return Nu(t, Qe.memoizedState, e);
      },
      useTransition: function () {
        var e = Sa(ko)[0],
          t = zt().memoizedState;
        return [e, t];
      },
      useMutableSource: lu,
      useSyncExternalStore: au,
      useId: Su,
      unstable_isNewReconciler: !1,
    },
    Im = {
      readContext: It,
      useCallback: wu,
      useContext: It,
      useEffect: ja,
      useImperativeHandle: vu,
      useInsertionEffect: gu,
      useLayoutEffect: yu,
      useMemo: bu,
      useReducer: ka,
      useRef: mu,
      useState: function () {
        return ka(ko);
      },
      useDebugValue: Ea,
      useDeferredValue: function (e) {
        var t = zt();
        return Qe === null ? (t.memoizedState = e) : Nu(t, Qe.memoizedState, e);
      },
      useTransition: function () {
        var e = ka(ko)[0],
          t = zt().memoizedState;
        return [e, t];
      },
      useMutableSource: lu,
      useSyncExternalStore: au,
      useId: Su,
      unstable_isNewReconciler: !1,
    };
  function Ut(e, t) {
    if (e && e.defaultProps) {
      (t = $({}, t)), (e = e.defaultProps);
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ca(e, t, n, r) {
    (t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : $({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Is = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? Qn(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = dt(),
        a = Dn(e),
        i = cn(r, a);
      (i.payload = t),
        n != null && (i.callback = n),
        (t = Tn(e, i, a)),
        t !== null && (Wt(t, e, a, r), Es(t, e, a));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = dt(),
        a = Dn(e),
        i = cn(r, a);
      (i.tag = 1),
        (i.payload = t),
        n != null && (i.callback = n),
        (t = Tn(e, i, a)),
        t !== null && (Wt(t, e, a, r), Es(t, e, a));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = dt(),
        r = Dn(e),
        a = cn(n, r);
      (a.tag = 2),
        t != null && (a.callback = t),
        (t = Tn(e, a, r)),
        t !== null && (Wt(t, e, r, n), Es(t, e, r));
    },
  };
  function Cu(e, t, n, r, a, i, p) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, i, p)
        : t.prototype && t.prototype.isPureReactComponent
        ? !uo(n, r) || !uo(a, i)
        : !0
    );
  }
  function _u(e, t, n) {
    var r = !1,
      a = Rn,
      i = t.contextType;
    return (
      typeof i == "object" && i !== null
        ? (i = It(i))
        : ((a = mt(t) ? Gn : st.current),
          (r = t.contextTypes),
          (i = (r = r != null) ? Nr(e, a) : Rn)),
      (t = new t(n, i)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = Is),
      (e.stateNode = t),
      (t._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = a),
        (e.__reactInternalMemoizedMaskedChildContext = i)),
      t
    );
  }
  function Ru(e, t, n, r) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && Is.enqueueReplaceState(t, t.state, null);
  }
  function _a(e, t, n, r) {
    var a = e.stateNode;
    (a.props = n), (a.state = e.memoizedState), (a.refs = {}), ma(e);
    var i = t.contextType;
    typeof i == "object" && i !== null
      ? (a.context = It(i))
      : ((i = mt(t) ? Gn : st.current), (a.context = Nr(e, i))),
      (a.state = e.memoizedState),
      (i = t.getDerivedStateFromProps),
      typeof i == "function" && (Ca(e, t, i, n), (a.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof a.getSnapshotBeforeUpdate == "function" ||
        (typeof a.UNSAFE_componentWillMount != "function" &&
          typeof a.componentWillMount != "function") ||
        ((t = a.state),
        typeof a.componentWillMount == "function" && a.componentWillMount(),
        typeof a.UNSAFE_componentWillMount == "function" &&
          a.UNSAFE_componentWillMount(),
        t !== a.state && Is.enqueueReplaceState(a, a.state, null),
        Cs(e, n, a, r),
        (a.state = e.memoizedState)),
      typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Ar(e, t) {
    try {
      var n = "",
        r = t;
      do (n += re(r)), (r = r.return);
      while (r);
      var a = n;
    } catch (i) {
      a =
        `
Error generating stack: ` +
        i.message +
        `
` +
        i.stack;
    }
    return { value: e, source: t, stack: a, digest: null };
  }
  function Ra(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Aa(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var zm = typeof WeakMap == "function" ? WeakMap : Map;
  function Au(e, t, n) {
    (n = cn(-1, n)), (n.tag = 3), (n.payload = { element: null });
    var r = t.value;
    return (
      (n.callback = function () {
        Us || ((Us = !0), ($a = r)), Aa(e, t);
      }),
      n
    );
  }
  function Pu(e, t, n) {
    (n = cn(-1, n)), (n.tag = 3);
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var a = t.value;
      (n.payload = function () {
        return r(a);
      }),
        (n.callback = function () {
          Aa(e, t);
        });
    }
    var i = e.stateNode;
    return (
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (n.callback = function () {
          Aa(e, t),
            typeof r != "function" &&
              (In === null ? (In = new Set([this])) : In.add(this));
          var p = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: p !== null ? p : "",
          });
        }),
      n
    );
  }
  function Tu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new zm();
      var a = new Set();
      r.set(t, a);
    } else (a = r.get(t)), a === void 0 && ((a = new Set()), r.set(t, a));
    a.has(n) || (a.add(n), (e = Ym.bind(null, e, t, n)), t.then(e, e));
  }
  function Ou(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Iu(e, t, n, r, a) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = cn(-1, 1)), (t.tag = 2), Tn(n, t, 1))),
            (n.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = a), e);
  }
  var Dm = U.ReactCurrentOwner,
    ht = !1;
  function ut(e, t, n, r) {
    t.child = e === null ? eu(t, null, n, r) : Er(t, e.child, n, r);
  }
  function zu(e, t, n, r, a) {
    n = n.render;
    var i = t.ref;
    return (
      _r(t, a),
      (r = ba(e, t, n, r, i, a)),
      (n = Na()),
      e !== null && !ht
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~a),
          un(e, t, a))
        : (Ie && n && oa(t), (t.flags |= 1), ut(e, t, r, a), t.child)
    );
  }
  function Du(e, t, n, r, a) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" &&
        !Ka(i) &&
        i.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = i), Mu(e, t, i, r, a))
        : ((e = qs(n.type, null, r, t, t.mode, a)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), (e.lanes & a) === 0)) {
      var p = i.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : uo), n(p, r) && e.ref === t.ref)
      )
        return un(e, t, a);
    }
    return (
      (t.flags |= 1),
      (e = Ln(i, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Mu(e, t, n, r, a) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (uo(i, r) && e.ref === t.ref)
        if (((ht = !1), (t.pendingProps = r = i), (e.lanes & a) !== 0))
          (e.flags & 131072) !== 0 && (ht = !0);
        else return (t.lanes = e.lanes), un(e, t, a);
    }
    return Pa(e, t, n, r, a);
  }
  function Lu(e, t, n) {
    var r = t.pendingProps,
      a = r.children,
      i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if ((t.mode & 1) === 0)
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Pe(Tr, _t),
          (_t |= n);
      else {
        if ((n & 1073741824) === 0)
          return (
            (e = i !== null ? i.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            Pe(Tr, _t),
            (_t |= e),
            null
          );
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = i !== null ? i.baseLanes : n),
          Pe(Tr, _t),
          (_t |= r);
      }
    else
      i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
        Pe(Tr, _t),
        (_t |= r);
    return ut(e, t, a, n), t.child;
  }
  function Fu(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function Pa(e, t, n, r, a) {
    var i = mt(n) ? Gn : st.current;
    return (
      (i = Nr(t, i)),
      _r(t, a),
      (n = ba(e, t, n, r, i, a)),
      (r = Na()),
      e !== null && !ht
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~a),
          un(e, t, a))
        : (Ie && r && oa(t), (t.flags |= 1), ut(e, t, n, a), t.child)
    );
  }
  function Bu(e, t, n, r, a) {
    if (mt(n)) {
      var i = !0;
      xs(t);
    } else i = !1;
    if ((_r(t, a), t.stateNode === null))
      Ds(e, t), _u(t, n, r), _a(t, n, r, a), (r = !0);
    else if (e === null) {
      var p = t.stateNode,
        x = t.memoizedProps;
      p.props = x;
      var b = p.context,
        C = n.contextType;
      typeof C == "object" && C !== null
        ? (C = It(C))
        : ((C = mt(n) ? Gn : st.current), (C = Nr(t, C)));
      var B = n.getDerivedStateFromProps,
        H =
          typeof B == "function" ||
          typeof p.getSnapshotBeforeUpdate == "function";
      H ||
        (typeof p.UNSAFE_componentWillReceiveProps != "function" &&
          typeof p.componentWillReceiveProps != "function") ||
        ((x !== r || b !== C) && Ru(t, p, r, C)),
        (Pn = !1);
      var M = t.memoizedState;
      (p.state = M),
        Cs(t, r, p, a),
        (b = t.memoizedState),
        x !== r || M !== b || pt.current || Pn
          ? (typeof B == "function" && (Ca(t, n, B, r), (b = t.memoizedState)),
            (x = Pn || Cu(t, n, x, r, M, b, C))
              ? (H ||
                  (typeof p.UNSAFE_componentWillMount != "function" &&
                    typeof p.componentWillMount != "function") ||
                  (typeof p.componentWillMount == "function" &&
                    p.componentWillMount(),
                  typeof p.UNSAFE_componentWillMount == "function" &&
                    p.UNSAFE_componentWillMount()),
                typeof p.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof p.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = b)),
            (p.props = r),
            (p.state = b),
            (p.context = C),
            (r = x))
          : (typeof p.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1));
    } else {
      (p = t.stateNode),
        nu(e, t),
        (x = t.memoizedProps),
        (C = t.type === t.elementType ? x : Ut(t.type, x)),
        (p.props = C),
        (H = t.pendingProps),
        (M = p.context),
        (b = n.contextType),
        typeof b == "object" && b !== null
          ? (b = It(b))
          : ((b = mt(n) ? Gn : st.current), (b = Nr(t, b)));
      var Z = n.getDerivedStateFromProps;
      (B =
        typeof Z == "function" ||
        typeof p.getSnapshotBeforeUpdate == "function") ||
        (typeof p.UNSAFE_componentWillReceiveProps != "function" &&
          typeof p.componentWillReceiveProps != "function") ||
        ((x !== H || M !== b) && Ru(t, p, r, b)),
        (Pn = !1),
        (M = t.memoizedState),
        (p.state = M),
        Cs(t, r, p, a);
      var X = t.memoizedState;
      x !== H || M !== X || pt.current || Pn
        ? (typeof Z == "function" && (Ca(t, n, Z, r), (X = t.memoizedState)),
          (C = Pn || Cu(t, n, C, r, M, X, b) || !1)
            ? (B ||
                (typeof p.UNSAFE_componentWillUpdate != "function" &&
                  typeof p.componentWillUpdate != "function") ||
                (typeof p.componentWillUpdate == "function" &&
                  p.componentWillUpdate(r, X, b),
                typeof p.UNSAFE_componentWillUpdate == "function" &&
                  p.UNSAFE_componentWillUpdate(r, X, b)),
              typeof p.componentDidUpdate == "function" && (t.flags |= 4),
              typeof p.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof p.componentDidUpdate != "function" ||
                (x === e.memoizedProps && M === e.memoizedState) ||
                (t.flags |= 4),
              typeof p.getSnapshotBeforeUpdate != "function" ||
                (x === e.memoizedProps && M === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = X)),
          (p.props = r),
          (p.state = X),
          (p.context = b),
          (r = C))
        : (typeof p.componentDidUpdate != "function" ||
            (x === e.memoizedProps && M === e.memoizedState) ||
            (t.flags |= 4),
          typeof p.getSnapshotBeforeUpdate != "function" ||
            (x === e.memoizedProps && M === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return Ta(e, t, n, r, i, a);
  }
  function Ta(e, t, n, r, a, i) {
    Fu(e, t);
    var p = (t.flags & 128) !== 0;
    if (!r && !p) return a && $c(t, n, !1), un(e, t, i);
    (r = t.stateNode), (Dm.current = t);
    var x =
      p && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (t.flags |= 1),
      e !== null && p
        ? ((t.child = Er(t, e.child, null, i)), (t.child = Er(t, null, x, i)))
        : ut(e, t, x, i),
      (t.memoizedState = r.state),
      a && $c(t, n, !0),
      t.child
    );
  }
  function Uu(e) {
    var t = e.stateNode;
    t.pendingContext
      ? Vc(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && Vc(e, t.context, !1),
      ha(e, t.containerInfo);
  }
  function Hu(e, t, n, r, a) {
    return jr(), ia(a), (t.flags |= 256), ut(e, t, n, r), t.child;
  }
  var Oa = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Ia(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Vu(e, t, n) {
    var r = t.pendingProps,
      a = De.current,
      i = !1,
      p = (t.flags & 128) !== 0,
      x;
    if (
      ((x = p) ||
        (x = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0),
      x
        ? ((i = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (a |= 1),
      Pe(De, a & 1),
      e === null)
    )
      return (
        aa(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824),
            null)
          : ((p = r.children),
            (e = r.fallback),
            i
              ? ((r = t.mode),
                (i = t.child),
                (p = { mode: "hidden", children: p }),
                (r & 1) === 0 && i !== null
                  ? ((i.childLanes = 0), (i.pendingProps = p))
                  : (i = Gs(p, r, 0, null)),
                (e = or(e, r, n, null)),
                (i.return = t),
                (e.return = t),
                (i.sibling = e),
                (t.child = i),
                (t.child.memoizedState = Ia(n)),
                (t.memoizedState = Oa),
                e)
              : za(t, p))
      );
    if (((a = e.memoizedState), a !== null && ((x = a.dehydrated), x !== null)))
      return Mm(e, t, p, r, x, a, n);
    if (i) {
      (i = r.fallback), (p = t.mode), (a = e.child), (x = a.sibling);
      var b = { mode: "hidden", children: r.children };
      return (
        (p & 1) === 0 && t.child !== a
          ? ((r = t.child),
            (r.childLanes = 0),
            (r.pendingProps = b),
            (t.deletions = null))
          : ((r = Ln(a, b)), (r.subtreeFlags = a.subtreeFlags & 14680064)),
        x !== null ? (i = Ln(x, i)) : ((i = or(i, p, n, null)), (i.flags |= 2)),
        (i.return = t),
        (r.return = t),
        (r.sibling = i),
        (t.child = r),
        (r = i),
        (i = t.child),
        (p = e.child.memoizedState),
        (p =
          p === null
            ? Ia(n)
            : {
                baseLanes: p.baseLanes | n,
                cachePool: null,
                transitions: p.transitions,
              }),
        (i.memoizedState = p),
        (i.childLanes = e.childLanes & ~n),
        (t.memoizedState = Oa),
        r
      );
    }
    return (
      (i = e.child),
      (e = i.sibling),
      (r = Ln(i, { mode: "visible", children: r.children })),
      (t.mode & 1) === 0 && (r.lanes = n),
      (r.return = t),
      (r.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = r),
      (t.memoizedState = null),
      r
    );
  }
  function za(e, t) {
    return (
      (t = Gs({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function zs(e, t, n, r) {
    return (
      r !== null && ia(r),
      Er(t, e.child, null, n),
      (e = za(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Mm(e, t, n, r, a, i, p) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (r = Ra(Error(s(422)))), zs(e, t, p, r))
        : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((i = r.fallback),
          (a = t.mode),
          (r = Gs({ mode: "visible", children: r.children }, a, 0, null)),
          (i = or(i, a, p, null)),
          (i.flags |= 2),
          (r.return = t),
          (i.return = t),
          (r.sibling = i),
          (t.child = r),
          (t.mode & 1) !== 0 && Er(t, e.child, null, p),
          (t.child.memoizedState = Ia(p)),
          (t.memoizedState = Oa),
          i);
    if ((t.mode & 1) === 0) return zs(e, t, p, null);
    if (a.data === "$!") {
      if (((r = a.nextSibling && a.nextSibling.dataset), r)) var x = r.dgst;
      return (
        (r = x), (i = Error(s(419))), (r = Ra(i, r, void 0)), zs(e, t, p, r)
      );
    }
    if (((x = (p & e.childLanes) !== 0), ht || x)) {
      if (((r = Ze), r !== null)) {
        switch (p & -p) {
          case 4:
            a = 2;
            break;
          case 16:
            a = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            a = 32;
            break;
          case 536870912:
            a = 268435456;
            break;
          default:
            a = 0;
        }
        (a = (a & (r.suspendedLanes | p)) !== 0 ? 0 : a),
          a !== 0 &&
            a !== i.retryLane &&
            ((i.retryLane = a), an(e, a), Wt(r, e, a, -1));
      }
      return Za(), (r = Ra(Error(s(421)))), zs(e, t, p, r);
    }
    return a.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = Jm.bind(null, e)),
        (a._reactRetry = t),
        null)
      : ((e = i.treeContext),
        (Ct = Cn(a.nextSibling)),
        (Et = t),
        (Ie = !0),
        (Bt = null),
        e !== null &&
          ((Tt[Ot++] = sn),
          (Tt[Ot++] = ln),
          (Tt[Ot++] = Yn),
          (sn = e.id),
          (ln = e.overflow),
          (Yn = t)),
        (t = za(t, r.children)),
        (t.flags |= 4096),
        t);
  }
  function Wu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), fa(e.return, t, n);
  }
  function Da(e, t, n, r, a) {
    var i = e.memoizedState;
    i === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: a,
        })
      : ((i.isBackwards = t),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = r),
        (i.tail = n),
        (i.tailMode = a));
  }
  function $u(e, t, n) {
    var r = t.pendingProps,
      a = r.revealOrder,
      i = r.tail;
    if ((ut(e, t, r.children, n), (r = De.current), (r & 2) !== 0))
      (r = (r & 1) | 2), (t.flags |= 128);
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Wu(e, n, t);
          else if (e.tag === 19) Wu(e, n, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      r &= 1;
    }
    if ((Pe(De, r), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (a) {
        case "forwards":
          for (n = t.child, a = null; n !== null; )
            (e = n.alternate),
              e !== null && _s(e) === null && (a = n),
              (n = n.sibling);
          (n = a),
            n === null
              ? ((a = t.child), (t.child = null))
              : ((a = n.sibling), (n.sibling = null)),
            Da(t, !1, a, n, i);
          break;
        case "backwards":
          for (n = null, a = t.child, t.child = null; a !== null; ) {
            if (((e = a.alternate), e !== null && _s(e) === null)) {
              t.child = a;
              break;
            }
            (e = a.sibling), (a.sibling = n), (n = a), (a = e);
          }
          Da(t, !0, n, null, i);
          break;
        case "together":
          Da(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function Ds(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function un(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (er |= t.lanes),
      (n & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (
        e = t.child, n = Ln(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (n = n.sibling = Ln(e, e.pendingProps)),
          (n.return = t);
      n.sibling = null;
    }
    return t.child;
  }
  function Lm(e, t, n) {
    switch (t.tag) {
      case 3:
        Uu(t), jr();
        break;
      case 5:
        su(t);
        break;
      case 1:
        mt(t.type) && xs(t);
        break;
      case 4:
        ha(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context,
          a = t.memoizedProps.value;
        Pe(ks, r._currentValue), (r._currentValue = a);
        break;
      case 13:
        if (((r = t.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (Pe(De, De.current & 1), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
            ? Vu(e, t, n)
            : (Pe(De, De.current & 1),
              (e = un(e, t, n)),
              e !== null ? e.sibling : null);
        Pe(De, De.current & 1);
        break;
      case 19:
        if (((r = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (r) return $u(e, t, n);
          t.flags |= 128;
        }
        if (
          ((a = t.memoizedState),
          a !== null &&
            ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
          Pe(De, De.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return (t.lanes = 0), Lu(e, t, n);
    }
    return un(e, t, n);
  }
  var Qu, Ma, qu, Gu;
  (Qu = function (e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        (n.child.return = n), (n = n.child);
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      (n.sibling.return = n.return), (n = n.sibling);
    }
  }),
    (Ma = function () {}),
    (qu = function (e, t, n, r) {
      var a = e.memoizedProps;
      if (a !== r) {
        (e = t.stateNode), Kn(Yt.current);
        var i = null;
        switch (n) {
          case "input":
            (a = Un(e, a)), (r = Un(e, r)), (i = []);
            break;
          case "select":
            (a = $({}, a, { value: void 0 })),
              (r = $({}, r, { value: void 0 })),
              (i = []);
            break;
          case "textarea":
            (a = et(e, a)), (r = et(e, r)), (i = []);
            break;
          default:
            typeof a.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = hs);
        }
        fr(n, r);
        var p;
        n = null;
        for (C in a)
          if (!r.hasOwnProperty(C) && a.hasOwnProperty(C) && a[C] != null)
            if (C === "style") {
              var x = a[C];
              for (p in x) x.hasOwnProperty(p) && (n || (n = {}), (n[p] = ""));
            } else
              C !== "dangerouslySetInnerHTML" &&
                C !== "children" &&
                C !== "suppressContentEditableWarning" &&
                C !== "suppressHydrationWarning" &&
                C !== "autoFocus" &&
                (d.hasOwnProperty(C)
                  ? i || (i = [])
                  : (i = i || []).push(C, null));
        for (C in r) {
          var b = r[C];
          if (
            ((x = a?.[C]),
            r.hasOwnProperty(C) && b !== x && (b != null || x != null))
          )
            if (C === "style")
              if (x) {
                for (p in x)
                  !x.hasOwnProperty(p) ||
                    (b && b.hasOwnProperty(p)) ||
                    (n || (n = {}), (n[p] = ""));
                for (p in b)
                  b.hasOwnProperty(p) &&
                    x[p] !== b[p] &&
                    (n || (n = {}), (n[p] = b[p]));
              } else n || (i || (i = []), i.push(C, n)), (n = b);
            else
              C === "dangerouslySetInnerHTML"
                ? ((b = b ? b.__html : void 0),
                  (x = x ? x.__html : void 0),
                  b != null && x !== b && (i = i || []).push(C, b))
                : C === "children"
                ? (typeof b != "string" && typeof b != "number") ||
                  (i = i || []).push(C, "" + b)
                : C !== "suppressContentEditableWarning" &&
                  C !== "suppressHydrationWarning" &&
                  (d.hasOwnProperty(C)
                    ? (b != null && C === "onScroll" && Te("scroll", e),
                      i || x === b || (i = []))
                    : (i = i || []).push(C, b));
        }
        n && (i = i || []).push("style", n);
        var C = i;
        (t.updateQueue = C) && (t.flags |= 4);
      }
    }),
    (Gu = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    });
  function Eo(e, t) {
    if (!Ie)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            t.alternate !== null && (n = t), (t = t.sibling);
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null; )
            n.alternate !== null && (r = n), (n = n.sibling);
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function at(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var a = e.child; a !== null; )
        (n |= a.lanes | a.childLanes),
          (r |= a.subtreeFlags & 14680064),
          (r |= a.flags & 14680064),
          (a.return = e),
          (a = a.sibling);
    else
      for (a = e.child; a !== null; )
        (n |= a.lanes | a.childLanes),
          (r |= a.subtreeFlags),
          (r |= a.flags),
          (a.return = e),
          (a = a.sibling);
    return (e.subtreeFlags |= r), (e.childLanes = n), t;
  }
  function Fm(e, t, n) {
    var r = t.pendingProps;
    switch ((sa(t), t.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return at(t), null;
      case 1:
        return mt(t.type) && ys(), at(t), null;
      case 3:
        return (
          (r = t.stateNode),
          Rr(),
          Oe(pt),
          Oe(st),
          xa(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (Ns(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Bt !== null && (Ga(Bt), (Bt = null)))),
          Ma(e, t),
          at(t),
          null
        );
      case 5:
        ga(t);
        var a = Kn(bo.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          qu(e, t, n, r, a),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return at(t), null;
          }
          if (((e = Kn(Yt.current)), Ns(t))) {
            (r = t.stateNode), (n = t.type);
            var i = t.memoizedProps;
            switch (((r[Gt] = t), (r[go] = i), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                Te("cancel", r), Te("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Te("load", r);
                break;
              case "video":
              case "audio":
                for (a = 0; a < po.length; a++) Te(po[a], r);
                break;
              case "source":
                Te("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Te("error", r), Te("load", r);
                break;
              case "details":
                Te("toggle", r);
                break;
              case "input":
                Wo(r, i), Te("invalid", r);
                break;
              case "select":
                (r._wrapperState = { wasMultiple: !!i.multiple }),
                  Te("invalid", r);
                break;
              case "textarea":
                tn(r, i), Te("invalid", r);
            }
            fr(n, i), (a = null);
            for (var p in i)
              if (i.hasOwnProperty(p)) {
                var x = i[p];
                p === "children"
                  ? typeof x == "string"
                    ? r.textContent !== x &&
                      (i.suppressHydrationWarning !== !0 &&
                        ms(r.textContent, x, e),
                      (a = ["children", x]))
                    : typeof x == "number" &&
                      r.textContent !== "" + x &&
                      (i.suppressHydrationWarning !== !0 &&
                        ms(r.textContent, x, e),
                      (a = ["children", "" + x]))
                  : d.hasOwnProperty(p) &&
                    x != null &&
                    p === "onScroll" &&
                    Te("scroll", r);
              }
            switch (n) {
              case "input":
                Nt(r), Qr(r, i, !0);
                break;
              case "textarea":
                Nt(r), Qo(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = hs);
            }
            (r = a), (t.updateQueue = r), r !== null && (t.flags |= 4);
          } else {
            (p = a.nodeType === 9 ? a : a.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = Vn(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = p.createElement("div")),
                    (e.innerHTML = "<script></script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                  ? (e = p.createElement(n, { is: r.is }))
                  : ((e = p.createElement(n)),
                    n === "select" &&
                      ((p = e),
                      r.multiple
                        ? (p.multiple = !0)
                        : r.size && (p.size = r.size)))
                : (e = p.createElementNS(e, n)),
              (e[Gt] = t),
              (e[go] = r),
              Qu(e, t, !1, !1),
              (t.stateNode = e);
            e: {
              switch (((p = Gr(n, r)), n)) {
                case "dialog":
                  Te("cancel", e), Te("close", e), (a = r);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Te("load", e), (a = r);
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < po.length; a++) Te(po[a], e);
                  a = r;
                  break;
                case "source":
                  Te("error", e), (a = r);
                  break;
                case "img":
                case "image":
                case "link":
                  Te("error", e), Te("load", e), (a = r);
                  break;
                case "details":
                  Te("toggle", e), (a = r);
                  break;
                case "input":
                  Wo(e, r), (a = Un(e, r)), Te("invalid", e);
                  break;
                case "option":
                  a = r;
                  break;
                case "select":
                  (e._wrapperState = { wasMultiple: !!r.multiple }),
                    (a = $({}, r, { value: void 0 })),
                    Te("invalid", e);
                  break;
                case "textarea":
                  tn(e, r), (a = et(e, r)), Te("invalid", e);
                  break;
                default:
                  a = r;
              }
              fr(n, a), (x = a);
              for (i in x)
                if (x.hasOwnProperty(i)) {
                  var b = x[i];
                  i === "style"
                    ? Go(e, b)
                    : i === "dangerouslySetInnerHTML"
                    ? ((b = b ? b.__html : void 0), b != null && dr(e, b))
                    : i === "children"
                    ? typeof b == "string"
                      ? (n !== "textarea" || b !== "") && Rt(e, b)
                      : typeof b == "number" && Rt(e, "" + b)
                    : i !== "suppressContentEditableWarning" &&
                      i !== "suppressHydrationWarning" &&
                      i !== "autoFocus" &&
                      (d.hasOwnProperty(i)
                        ? b != null && i === "onScroll" && Te("scroll", e)
                        : b != null && J(e, i, b, p));
                }
              switch (n) {
                case "input":
                  Nt(e), Qr(e, r, !1);
                  break;
                case "textarea":
                  Nt(e), Qo(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ie(r.value));
                  break;
                case "select":
                  (e.multiple = !!r.multiple),
                    (i = r.value),
                    i != null
                      ? mn(e, !!r.multiple, i, !1)
                      : r.defaultValue != null &&
                        mn(e, !!r.multiple, r.defaultValue, !0);
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = hs);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return at(t), null;
      case 6:
        if (e && t.stateNode != null) Gu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (((n = Kn(bo.current)), Kn(Yt.current), Ns(t))) {
            if (
              ((r = t.stateNode),
              (n = t.memoizedProps),
              (r[Gt] = t),
              (i = r.nodeValue !== n) && ((e = Et), e !== null))
            )
              switch (e.tag) {
                case 3:
                  ms(r.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    ms(r.nodeValue, n, (e.mode & 1) !== 0);
              }
            i && (t.flags |= 4);
          } else
            (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[Gt] = t),
              (t.stateNode = r);
        }
        return at(t), null;
      case 13:
        if (
          (Oe(De),
          (r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (Ie && Ct !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            Zc(), jr(), (t.flags |= 98560), (i = !1);
          else if (((i = Ns(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (
                ((i = t.memoizedState),
                (i = i !== null ? i.dehydrated : null),
                !i)
              )
                throw Error(s(317));
              i[Gt] = t;
            } else
              jr(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4);
            at(t), (i = !1);
          } else Bt !== null && (Ga(Bt), (Bt = null)), (i = !0);
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = n), t)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (De.current & 1) !== 0
                  ? qe === 0 && (qe = 3)
                  : Za())),
            t.updateQueue !== null && (t.flags |= 4),
            at(t),
            null);
      case 4:
        return (
          Rr(),
          Ma(e, t),
          e === null && mo(t.stateNode.containerInfo),
          at(t),
          null
        );
      case 10:
        return da(t.type._context), at(t), null;
      case 17:
        return mt(t.type) && ys(), at(t), null;
      case 19:
        if ((Oe(De), (i = t.memoizedState), i === null)) return at(t), null;
        if (((r = (t.flags & 128) !== 0), (p = i.rendering), p === null))
          if (r) Eo(i, !1);
          else {
            if (qe !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((p = _s(e)), p !== null)) {
                  for (
                    t.flags |= 128,
                      Eo(i, !1),
                      r = p.updateQueue,
                      r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      r = n,
                      n = t.child;
                    n !== null;

                  )
                    (i = n),
                      (e = r),
                      (i.flags &= 14680066),
                      (p = i.alternate),
                      p === null
                        ? ((i.childLanes = 0),
                          (i.lanes = e),
                          (i.child = null),
                          (i.subtreeFlags = 0),
                          (i.memoizedProps = null),
                          (i.memoizedState = null),
                          (i.updateQueue = null),
                          (i.dependencies = null),
                          (i.stateNode = null))
                        : ((i.childLanes = p.childLanes),
                          (i.lanes = p.lanes),
                          (i.child = p.child),
                          (i.subtreeFlags = 0),
                          (i.deletions = null),
                          (i.memoizedProps = p.memoizedProps),
                          (i.memoizedState = p.memoizedState),
                          (i.updateQueue = p.updateQueue),
                          (i.type = p.type),
                          (e = p.dependencies),
                          (i.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling);
                  return Pe(De, (De.current & 1) | 2), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null &&
              Be() > Or &&
              ((t.flags |= 128), (r = !0), Eo(i, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = _s(p)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                Eo(i, !0),
                i.tail === null &&
                  i.tailMode === "hidden" &&
                  !p.alternate &&
                  !Ie)
              )
                return at(t), null;
            } else
              2 * Be() - i.renderingStartTime > Or &&
                n !== 1073741824 &&
                ((t.flags |= 128), (r = !0), Eo(i, !1), (t.lanes = 4194304));
          i.isBackwards
            ? ((p.sibling = t.child), (t.child = p))
            : ((n = i.last),
              n !== null ? (n.sibling = p) : (t.child = p),
              (i.last = p));
        }
        return i.tail !== null
          ? ((t = i.tail),
            (i.rendering = t),
            (i.tail = t.sibling),
            (i.renderingStartTime = Be()),
            (t.sibling = null),
            (n = De.current),
            Pe(De, r ? (n & 1) | 2 : n & 1),
            t)
          : (at(t), null);
      case 22:
      case 23:
        return (
          Ja(),
          (r = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
          r && (t.mode & 1) !== 0
            ? (_t & 1073741824) !== 0 &&
              (at(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : at(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function Bm(e, t) {
    switch ((sa(t), t.tag)) {
      case 1:
        return (
          mt(t.type) && ys(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Rr(),
          Oe(pt),
          Oe(st),
          xa(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return ga(t), null;
      case 13:
        if (
          (Oe(De), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(s(340));
          jr();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return Oe(De), null;
      case 4:
        return Rr(), null;
      case 10:
        return da(t.type._context), null;
      case 22:
      case 23:
        return Ja(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ms = !1,
    it = !1,
    Um = typeof WeakSet == "function" ? WeakSet : Set,
    K = null;
  function Pr(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Le(e, t, r);
        }
      else n.current = null;
  }
  function La(e, t, n) {
    try {
      n();
    } catch (r) {
      Le(e, t, r);
    }
  }
  var Yu = !1;
  function Hm(e, t) {
    if (((Jl = rs), (e = Cc()), Hl(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var a = r.anchorOffset,
              i = r.focusNode;
            r = r.focusOffset;
            try {
              n.nodeType, i.nodeType;
            } catch {
              n = null;
              break e;
            }
            var p = 0,
              x = -1,
              b = -1,
              C = 0,
              B = 0,
              H = e,
              M = null;
            t: for (;;) {
              for (
                var Z;
                H !== n || (a !== 0 && H.nodeType !== 3) || (x = p + a),
                  H !== i || (r !== 0 && H.nodeType !== 3) || (b = p + r),
                  H.nodeType === 3 && (p += H.nodeValue.length),
                  (Z = H.firstChild) !== null;

              )
                (M = H), (H = Z);
              for (;;) {
                if (H === e) break t;
                if (
                  (M === n && ++C === a && (x = p),
                  M === i && ++B === r && (b = p),
                  (Z = H.nextSibling) !== null)
                )
                  break;
                (H = M), (M = H.parentNode);
              }
              H = Z;
            }
            n = x === -1 || b === -1 ? null : { start: x, end: b };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      Zl = { focusedElem: e, selectionRange: n }, rs = !1, K = t;
      K !== null;

    )
      if (((t = K), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        (e.return = t), (K = e);
      else
        for (; K !== null; ) {
          t = K;
          try {
            var X = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (X !== null) {
                    var se = X.memoizedProps,
                      Ue = X.memoizedState,
                      k = t.stateNode,
                      N = k.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? se : Ut(t.type, se),
                        Ue
                      );
                    k.__reactInternalSnapshotBeforeUpdate = N;
                  }
                  break;
                case 3:
                  var E = t.stateNode.containerInfo;
                  E.nodeType === 1
                    ? (E.textContent = "")
                    : E.nodeType === 9 &&
                      E.documentElement &&
                      E.removeChild(E.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(s(163));
              }
          } catch (W) {
            Le(t, t.return, W);
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), (K = e);
            break;
          }
          K = t.return;
        }
    return (X = Yu), (Yu = !1), X;
  }
  function Co(e, t, n) {
    var r = t.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var a = (r = r.next);
      do {
        if ((a.tag & e) === e) {
          var i = a.destroy;
          (a.destroy = void 0), i !== void 0 && La(t, n, i);
        }
        a = a.next;
      } while (a !== r);
    }
  }
  function Ls(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function Fa(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function Ju(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), Ju(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[Gt],
          delete t[go],
          delete t[ta],
          delete t[km],
          delete t[jm])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  function Zu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Ku(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || Zu(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ba(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      (e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = hs));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (Ba(e, t, n), e = e.sibling; e !== null; )
        Ba(e, t, n), (e = e.sibling);
  }
  function Ua(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && ((e = e.child), e !== null))
      for (Ua(e, t, n), e = e.sibling; e !== null; )
        Ua(e, t, n), (e = e.sibling);
  }
  var nt = null,
    Ht = !1;
  function On(e, t, n) {
    for (n = n.child; n !== null; ) Xu(e, t, n), (n = n.sibling);
  }
  function Xu(e, t, n) {
    if (qt && typeof qt.onCommitFiberUnmount == "function")
      try {
        qt.onCommitFiberUnmount(Zo, n);
      } catch {}
    switch (n.tag) {
      case 5:
        it || Pr(n, t);
      case 6:
        var r = nt,
          a = Ht;
        (nt = null),
          On(e, t, n),
          (nt = r),
          (Ht = a),
          nt !== null &&
            (Ht
              ? ((e = nt),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : nt.removeChild(n.stateNode));
        break;
      case 18:
        nt !== null &&
          (Ht
            ? ((e = nt),
              (n = n.stateNode),
              e.nodeType === 8
                ? ea(e.parentNode, n)
                : e.nodeType === 1 && ea(e, n),
              oo(e))
            : ea(nt, n.stateNode));
        break;
      case 4:
        (r = nt),
          (a = Ht),
          (nt = n.stateNode.containerInfo),
          (Ht = !0),
          On(e, t, n),
          (nt = r),
          (Ht = a);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !it &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          a = r = r.next;
          do {
            var i = a,
              p = i.destroy;
            (i = i.tag),
              p !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && La(n, t, p),
              (a = a.next);
          } while (a !== r);
        }
        On(e, t, n);
        break;
      case 1:
        if (
          !it &&
          (Pr(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            (r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount();
          } catch (x) {
            Le(n, t, x);
          }
        On(e, t, n);
        break;
      case 21:
        On(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((it = (r = it) || n.memoizedState !== null), On(e, t, n), (it = r))
          : On(e, t, n);
        break;
      default:
        On(e, t, n);
    }
  }
  function ed(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Um()),
        t.forEach(function (r) {
          var a = Zm.bind(null, e, r);
          n.has(r) || (n.add(r), r.then(a, a));
        });
    }
  }
  function Vt(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var a = n[r];
        try {
          var i = e,
            p = t,
            x = p;
          e: for (; x !== null; ) {
            switch (x.tag) {
              case 5:
                (nt = x.stateNode), (Ht = !1);
                break e;
              case 3:
                (nt = x.stateNode.containerInfo), (Ht = !0);
                break e;
              case 4:
                (nt = x.stateNode.containerInfo), (Ht = !0);
                break e;
            }
            x = x.return;
          }
          if (nt === null) throw Error(s(160));
          Xu(i, p, a), (nt = null), (Ht = !1);
          var b = a.alternate;
          b !== null && (b.return = null), (a.return = null);
        } catch (C) {
          Le(a, t, C);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) td(t, e), (t = t.sibling);
  }
  function td(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Vt(t, e), Zt(e), r & 4)) {
          try {
            Co(3, e, e.return), Ls(3, e);
          } catch (se) {
            Le(e, e.return, se);
          }
          try {
            Co(5, e, e.return);
          } catch (se) {
            Le(e, e.return, se);
          }
        }
        break;
      case 1:
        Vt(t, e), Zt(e), r & 512 && n !== null && Pr(n, n.return);
        break;
      case 5:
        if (
          (Vt(t, e),
          Zt(e),
          r & 512 && n !== null && Pr(n, n.return),
          e.flags & 32)
        ) {
          var a = e.stateNode;
          try {
            Rt(a, "");
          } catch (se) {
            Le(e, e.return, se);
          }
        }
        if (r & 4 && ((a = e.stateNode), a != null)) {
          var i = e.memoizedProps,
            p = n !== null ? n.memoizedProps : i,
            x = e.type,
            b = e.updateQueue;
          if (((e.updateQueue = null), b !== null))
            try {
              x === "input" && i.type === "radio" && i.name != null && $r(a, i),
                Gr(x, p);
              var C = Gr(x, i);
              for (p = 0; p < b.length; p += 2) {
                var B = b[p],
                  H = b[p + 1];
                B === "style"
                  ? Go(a, H)
                  : B === "dangerouslySetInnerHTML"
                  ? dr(a, H)
                  : B === "children"
                  ? Rt(a, H)
                  : J(a, B, H, C);
              }
              switch (x) {
                case "input":
                  en(a, i);
                  break;
                case "textarea":
                  $o(a, i);
                  break;
                case "select":
                  var M = a._wrapperState.wasMultiple;
                  a._wrapperState.wasMultiple = !!i.multiple;
                  var Z = i.value;
                  Z != null
                    ? mn(a, !!i.multiple, Z, !1)
                    : M !== !!i.multiple &&
                      (i.defaultValue != null
                        ? mn(a, !!i.multiple, i.defaultValue, !0)
                        : mn(a, !!i.multiple, i.multiple ? [] : "", !1));
              }
              a[go] = i;
            } catch (se) {
              Le(e, e.return, se);
            }
        }
        break;
      case 6:
        if ((Vt(t, e), Zt(e), r & 4)) {
          if (e.stateNode === null) throw Error(s(162));
          (a = e.stateNode), (i = e.memoizedProps);
          try {
            a.nodeValue = i;
          } catch (se) {
            Le(e, e.return, se);
          }
        }
        break;
      case 3:
        if (
          (Vt(t, e), Zt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            oo(t.containerInfo);
          } catch (se) {
            Le(e, e.return, se);
          }
        break;
      case 4:
        Vt(t, e), Zt(e);
        break;
      case 13:
        Vt(t, e),
          Zt(e),
          (a = e.child),
          a.flags & 8192 &&
            ((i = a.memoizedState !== null),
            (a.stateNode.isHidden = i),
            !i ||
              (a.alternate !== null && a.alternate.memoizedState !== null) ||
              (Wa = Be())),
          r & 4 && ed(e);
        break;
      case 22:
        if (
          ((B = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((it = (C = it) || B), Vt(t, e), (it = C)) : Vt(t, e),
          Zt(e),
          r & 8192)
        ) {
          if (
            ((C = e.memoizedState !== null),
            (e.stateNode.isHidden = C) && !B && (e.mode & 1) !== 0)
          )
            for (K = e, B = e.child; B !== null; ) {
              for (H = K = B; K !== null; ) {
                switch (((M = K), (Z = M.child), M.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Co(4, M, M.return);
                    break;
                  case 1:
                    Pr(M, M.return);
                    var X = M.stateNode;
                    if (typeof X.componentWillUnmount == "function") {
                      (r = M), (n = M.return);
                      try {
                        (t = r),
                          (X.props = t.memoizedProps),
                          (X.state = t.memoizedState),
                          X.componentWillUnmount();
                      } catch (se) {
                        Le(r, n, se);
                      }
                    }
                    break;
                  case 5:
                    Pr(M, M.return);
                    break;
                  case 22:
                    if (M.memoizedState !== null) {
                      od(H);
                      continue;
                    }
                }
                Z !== null ? ((Z.return = M), (K = Z)) : od(H);
              }
              B = B.sibling;
            }
          e: for (B = null, H = e; ; ) {
            if (H.tag === 5) {
              if (B === null) {
                B = H;
                try {
                  (a = H.stateNode),
                    C
                      ? ((i = a.style),
                        typeof i.setProperty == "function"
                          ? i.setProperty("display", "none", "important")
                          : (i.display = "none"))
                      : ((x = H.stateNode),
                        (b = H.memoizedProps.style),
                        (p =
                          b != null && b.hasOwnProperty("display")
                            ? b.display
                            : null),
                        (x.style.display = qo("display", p)));
                } catch (se) {
                  Le(e, e.return, se);
                }
              }
            } else if (H.tag === 6) {
              if (B === null)
                try {
                  H.stateNode.nodeValue = C ? "" : H.memoizedProps;
                } catch (se) {
                  Le(e, e.return, se);
                }
            } else if (
              ((H.tag !== 22 && H.tag !== 23) ||
                H.memoizedState === null ||
                H === e) &&
              H.child !== null
            ) {
              (H.child.return = H), (H = H.child);
              continue;
            }
            if (H === e) break e;
            for (; H.sibling === null; ) {
              if (H.return === null || H.return === e) break e;
              B === H && (B = null), (H = H.return);
            }
            B === H && (B = null),
              (H.sibling.return = H.return),
              (H = H.sibling);
          }
        }
        break;
      case 19:
        Vt(t, e), Zt(e), r & 4 && ed(e);
        break;
      case 21:
        break;
      default:
        Vt(t, e), Zt(e);
    }
  }
  function Zt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Zu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (r.tag) {
          case 5:
            var a = r.stateNode;
            r.flags & 32 && (Rt(a, ""), (r.flags &= -33));
            var i = Ku(e);
            Ua(e, i, a);
            break;
          case 3:
          case 4:
            var p = r.stateNode.containerInfo,
              x = Ku(e);
            Ba(e, x, p);
            break;
          default:
            throw Error(s(161));
        }
      } catch (b) {
        Le(e, e.return, b);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Vm(e, t, n) {
    (K = e), nd(e);
  }
  function nd(e, t, n) {
    for (var r = (e.mode & 1) !== 0; K !== null; ) {
      var a = K,
        i = a.child;
      if (a.tag === 22 && r) {
        var p = a.memoizedState !== null || Ms;
        if (!p) {
          var x = a.alternate,
            b = (x !== null && x.memoizedState !== null) || it;
          x = Ms;
          var C = it;
          if (((Ms = p), (it = b) && !C))
            for (K = a; K !== null; )
              (p = K),
                (b = p.child),
                p.tag === 22 && p.memoizedState !== null
                  ? sd(a)
                  : b !== null
                  ? ((b.return = p), (K = b))
                  : sd(a);
          for (; i !== null; ) (K = i), nd(i), (i = i.sibling);
          (K = a), (Ms = x), (it = C);
        }
        rd(e);
      } else
        (a.subtreeFlags & 8772) !== 0 && i !== null
          ? ((i.return = a), (K = i))
          : rd(e);
    }
  }
  function rd(e) {
    for (; K !== null; ) {
      var t = K;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                it || Ls(5, t);
                break;
              case 1:
                var r = t.stateNode;
                if (t.flags & 4 && !it)
                  if (n === null) r.componentDidMount();
                  else {
                    var a =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : Ut(t.type, n.memoizedProps);
                    r.componentDidUpdate(
                      a,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate
                    );
                  }
                var i = t.updateQueue;
                i !== null && ou(t, i, r);
                break;
              case 3:
                var p = t.updateQueue;
                if (p !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  ou(t, p, n);
                }
                break;
              case 5:
                var x = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = x;
                  var b = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      b.autoFocus && n.focus();
                      break;
                    case "img":
                      b.src && (n.src = b.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (t.memoizedState === null) {
                  var C = t.alternate;
                  if (C !== null) {
                    var B = C.memoizedState;
                    if (B !== null) {
                      var H = B.dehydrated;
                      H !== null && oo(H);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(s(163));
            }
          it || (t.flags & 512 && Fa(t));
        } catch (M) {
          Le(t, t.return, M);
        }
      }
      if (t === e) {
        K = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        (n.return = t.return), (K = n);
        break;
      }
      K = t.return;
    }
  }
  function od(e) {
    for (; K !== null; ) {
      var t = K;
      if (t === e) {
        K = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        (n.return = t.return), (K = n);
        break;
      }
      K = t.return;
    }
  }
  function sd(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Ls(4, t);
            } catch (b) {
              Le(t, n, b);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var a = t.return;
              try {
                r.componentDidMount();
              } catch (b) {
                Le(t, a, b);
              }
            }
            var i = t.return;
            try {
              Fa(t);
            } catch (b) {
              Le(t, i, b);
            }
            break;
          case 5:
            var p = t.return;
            try {
              Fa(t);
            } catch (b) {
              Le(t, p, b);
            }
        }
      } catch (b) {
        Le(t, t.return, b);
      }
      if (t === e) {
        K = null;
        break;
      }
      var x = t.sibling;
      if (x !== null) {
        (x.return = t.return), (K = x);
        break;
      }
      K = t.return;
    }
  }
  var Wm = Math.ceil,
    Fs = U.ReactCurrentDispatcher,
    Ha = U.ReactCurrentOwner,
    Dt = U.ReactCurrentBatchConfig,
    Ne = 0,
    Ze = null,
    We = null,
    rt = 0,
    _t = 0,
    Tr = _n(0),
    qe = 0,
    _o = null,
    er = 0,
    Bs = 0,
    Va = 0,
    Ro = null,
    gt = null,
    Wa = 0,
    Or = 1 / 0,
    dn = null,
    Us = !1,
    $a = null,
    In = null,
    Hs = !1,
    zn = null,
    Vs = 0,
    Ao = 0,
    Qa = null,
    Ws = -1,
    $s = 0;
  function dt() {
    return (Ne & 6) !== 0 ? Be() : Ws !== -1 ? Ws : (Ws = Be());
  }
  function Dn(e) {
    return (e.mode & 1) === 0
      ? 1
      : (Ne & 2) !== 0 && rt !== 0
      ? rt & -rt
      : Cm.transition !== null
      ? ($s === 0 && ($s = Ki()), $s)
      : ((e = ke),
        e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : ac(e.type))),
        e);
  }
  function Wt(e, t, n, r) {
    if (50 < Ao) throw ((Ao = 0), (Qa = null), Error(s(185)));
    Xr(e, n, r),
      ((Ne & 2) === 0 || e !== Ze) &&
        (e === Ze && ((Ne & 2) === 0 && (Bs |= n), qe === 4 && Mn(e, rt)),
        yt(e, r),
        n === 1 &&
          Ne === 0 &&
          (t.mode & 1) === 0 &&
          ((Or = Be() + 500), vs && An()));
  }
  function yt(e, t) {
    var n = e.callbackNode;
    Cp(e, t);
    var r = es(e, e === Ze ? rt : 0);
    if (r === 0)
      n !== null && Yi(n), (e.callbackNode = null), (e.callbackPriority = 0);
    else if (((t = r & -r), e.callbackPriority !== t)) {
      if ((n != null && Yi(n), t === 1))
        e.tag === 0 ? Em(ad.bind(null, e)) : Qc(ad.bind(null, e)),
          Nm(function () {
            (Ne & 6) === 0 && An();
          }),
          (n = null);
      else {
        switch (Xi(r)) {
          case 1:
            n = jl;
            break;
          case 4:
            n = Ji;
            break;
          case 16:
            n = Jo;
            break;
          case 536870912:
            n = Zi;
            break;
          default:
            n = Jo;
        }
        n = hd(n, ld.bind(null, e));
      }
      (e.callbackPriority = t), (e.callbackNode = n);
    }
  }
  function ld(e, t) {
    if (((Ws = -1), ($s = 0), (Ne & 6) !== 0)) throw Error(s(327));
    var n = e.callbackNode;
    if (Ir() && e.callbackNode !== n) return null;
    var r = es(e, e === Ze ? rt : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Qs(e, r);
    else {
      t = r;
      var a = Ne;
      Ne |= 2;
      var i = cd();
      (Ze !== e || rt !== t) && ((dn = null), (Or = Be() + 500), nr(e, t));
      do
        try {
          qm();
          break;
        } catch (x) {
          id(e, x);
        }
      while (!0);
      ua(),
        (Fs.current = i),
        (Ne = a),
        We !== null ? (t = 0) : ((Ze = null), (rt = 0), (t = qe));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((a = El(e)), a !== 0 && ((r = a), (t = qa(e, a)))),
        t === 1)
      )
        throw ((n = _o), nr(e, 0), Mn(e, r), yt(e, Be()), n);
      if (t === 6) Mn(e, r);
      else {
        if (
          ((a = e.current.alternate),
          (r & 30) === 0 &&
            !$m(a) &&
            ((t = Qs(e, r)),
            t === 2 && ((i = El(e)), i !== 0 && ((r = i), (t = qa(e, i)))),
            t === 1))
        )
          throw ((n = _o), nr(e, 0), Mn(e, r), yt(e, Be()), n);
        switch (((e.finishedWork = a), (e.finishedLanes = r), t)) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            rr(e, gt, dn);
            break;
          case 3:
            if (
              (Mn(e, r),
              (r & 130023424) === r && ((t = Wa + 500 - Be()), 10 < t))
            ) {
              if (es(e, 0) !== 0) break;
              if (((a = e.suspendedLanes), (a & r) !== r)) {
                dt(), (e.pingedLanes |= e.suspendedLanes & a);
                break;
              }
              e.timeoutHandle = Xl(rr.bind(null, e, gt, dn), t);
              break;
            }
            rr(e, gt, dn);
            break;
          case 4:
            if ((Mn(e, r), (r & 4194240) === r)) break;
            for (t = e.eventTimes, a = -1; 0 < r; ) {
              var p = 31 - Lt(r);
              (i = 1 << p), (p = t[p]), p > a && (a = p), (r &= ~i);
            }
            if (
              ((r = a),
              (r = Be() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                  ? 480
                  : 1080 > r
                  ? 1080
                  : 1920 > r
                  ? 1920
                  : 3e3 > r
                  ? 3e3
                  : 4320 > r
                  ? 4320
                  : 1960 * Wm(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = Xl(rr.bind(null, e, gt, dn), r);
              break;
            }
            rr(e, gt, dn);
            break;
          case 5:
            rr(e, gt, dn);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return yt(e, Be()), e.callbackNode === n ? ld.bind(null, e) : null;
  }
  function qa(e, t) {
    var n = Ro;
    return (
      e.current.memoizedState.isDehydrated && (nr(e, t).flags |= 256),
      (e = Qs(e, t)),
      e !== 2 && ((t = gt), (gt = n), t !== null && Ga(t)),
      e
    );
  }
  function Ga(e) {
    gt === null ? (gt = e) : gt.push.apply(gt, e);
  }
  function $m(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var a = n[r],
              i = a.getSnapshot;
            a = a.value;
            try {
              if (!Ft(i(), a)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        (n.return = t), (t = n);
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function Mn(e, t) {
    for (
      t &= ~Va,
        t &= ~Bs,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;

    ) {
      var n = 31 - Lt(t),
        r = 1 << n;
      (e[n] = -1), (t &= ~r);
    }
  }
  function ad(e) {
    if ((Ne & 6) !== 0) throw Error(s(327));
    Ir();
    var t = es(e, 0);
    if ((t & 1) === 0) return yt(e, Be()), null;
    var n = Qs(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = El(e);
      r !== 0 && ((t = r), (n = qa(e, r)));
    }
    if (n === 1) throw ((n = _o), nr(e, 0), Mn(e, t), yt(e, Be()), n);
    if (n === 6) throw Error(s(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      rr(e, gt, dn),
      yt(e, Be()),
      null
    );
  }
  function Ya(e, t) {
    var n = Ne;
    Ne |= 1;
    try {
      return e(t);
    } finally {
      (Ne = n), Ne === 0 && ((Or = Be() + 500), vs && An());
    }
  }
  function tr(e) {
    zn !== null && zn.tag === 0 && (Ne & 6) === 0 && Ir();
    var t = Ne;
    Ne |= 1;
    var n = Dt.transition,
      r = ke;
    try {
      if (((Dt.transition = null), (ke = 1), e)) return e();
    } finally {
      (ke = r), (Dt.transition = n), (Ne = t), (Ne & 6) === 0 && An();
    }
  }
  function Ja() {
    (_t = Tr.current), Oe(Tr);
  }
  function nr(e, t) {
    (e.finishedWork = null), (e.finishedLanes = 0);
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), bm(n)), We !== null))
      for (n = We.return; n !== null; ) {
        var r = n;
        switch ((sa(r), r.tag)) {
          case 1:
            (r = r.type.childContextTypes), r != null && ys();
            break;
          case 3:
            Rr(), Oe(pt), Oe(st), xa();
            break;
          case 5:
            ga(r);
            break;
          case 4:
            Rr();
            break;
          case 13:
            Oe(De);
            break;
          case 19:
            Oe(De);
            break;
          case 10:
            da(r.type._context);
            break;
          case 22:
          case 23:
            Ja();
        }
        n = n.return;
      }
    if (
      ((Ze = e),
      (We = e = Ln(e.current, null)),
      (rt = _t = t),
      (qe = 0),
      (_o = null),
      (Va = Bs = er = 0),
      (gt = Ro = null),
      Zn !== null)
    ) {
      for (t = 0; t < Zn.length; t++)
        if (((n = Zn[t]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var a = r.next,
            i = n.pending;
          if (i !== null) {
            var p = i.next;
            (i.next = a), (r.next = p);
          }
          n.pending = r;
        }
      Zn = null;
    }
    return e;
  }
  function id(e, t) {
    do {
      var n = We;
      try {
        if ((ua(), (Rs.current = Os), As)) {
          for (var r = Me.memoizedState; r !== null; ) {
            var a = r.queue;
            a !== null && (a.pending = null), (r = r.next);
          }
          As = !1;
        }
        if (
          ((Xn = 0),
          (Je = Qe = Me = null),
          (No = !1),
          (So = 0),
          (Ha.current = null),
          n === null || n.return === null)
        ) {
          (qe = 1), (_o = t), (We = null);
          break;
        }
        e: {
          var i = e,
            p = n.return,
            x = n,
            b = t;
          if (
            ((t = rt),
            (x.flags |= 32768),
            b !== null && typeof b == "object" && typeof b.then == "function")
          ) {
            var C = b,
              B = x,
              H = B.tag;
            if ((B.mode & 1) === 0 && (H === 0 || H === 11 || H === 15)) {
              var M = B.alternate;
              M
                ? ((B.updateQueue = M.updateQueue),
                  (B.memoizedState = M.memoizedState),
                  (B.lanes = M.lanes))
                : ((B.updateQueue = null), (B.memoizedState = null));
            }
            var Z = Ou(p);
            if (Z !== null) {
              (Z.flags &= -257),
                Iu(Z, p, x, i, t),
                Z.mode & 1 && Tu(i, C, t),
                (t = Z),
                (b = C);
              var X = t.updateQueue;
              if (X === null) {
                var se = new Set();
                se.add(b), (t.updateQueue = se);
              } else X.add(b);
              break e;
            } else {
              if ((t & 1) === 0) {
                Tu(i, C, t), Za();
                break e;
              }
              b = Error(s(426));
            }
          } else if (Ie && x.mode & 1) {
            var Ue = Ou(p);
            if (Ue !== null) {
              (Ue.flags & 65536) === 0 && (Ue.flags |= 256),
                Iu(Ue, p, x, i, t),
                ia(Ar(b, x));
              break e;
            }
          }
          (i = b = Ar(b, x)),
            qe !== 4 && (qe = 2),
            Ro === null ? (Ro = [i]) : Ro.push(i),
            (i = p);
          do {
            switch (i.tag) {
              case 3:
                (i.flags |= 65536), (t &= -t), (i.lanes |= t);
                var k = Au(i, b, t);
                ru(i, k);
                break e;
              case 1:
                x = b;
                var N = i.type,
                  E = i.stateNode;
                if (
                  (i.flags & 128) === 0 &&
                  (typeof N.getDerivedStateFromError == "function" ||
                    (E !== null &&
                      typeof E.componentDidCatch == "function" &&
                      (In === null || !In.has(E))))
                ) {
                  (i.flags |= 65536), (t &= -t), (i.lanes |= t);
                  var W = Pu(i, x, t);
                  ru(i, W);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        dd(n);
      } catch (ae) {
        (t = ae), We === n && n !== null && (We = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function cd() {
    var e = Fs.current;
    return (Fs.current = Os), e === null ? Os : e;
  }
  function Za() {
    (qe === 0 || qe === 3 || qe === 2) && (qe = 4),
      Ze === null ||
        ((er & 268435455) === 0 && (Bs & 268435455) === 0) ||
        Mn(Ze, rt);
  }
  function Qs(e, t) {
    var n = Ne;
    Ne |= 2;
    var r = cd();
    (Ze !== e || rt !== t) && ((dn = null), nr(e, t));
    do
      try {
        Qm();
        break;
      } catch (a) {
        id(e, a);
      }
    while (!0);
    if ((ua(), (Ne = n), (Fs.current = r), We !== null)) throw Error(s(261));
    return (Ze = null), (rt = 0), qe;
  }
  function Qm() {
    for (; We !== null; ) ud(We);
  }
  function qm() {
    for (; We !== null && !xp(); ) ud(We);
  }
  function ud(e) {
    var t = md(e.alternate, e, _t);
    (e.memoizedProps = e.pendingProps),
      t === null ? dd(e) : (We = t),
      (Ha.current = null);
  }
  function dd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((n = Fm(n, t, _t)), n !== null)) {
          We = n;
          return;
        }
      } else {
        if (((n = Bm(n, t)), n !== null)) {
          (n.flags &= 32767), (We = n);
          return;
        }
        if (e !== null)
          (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
        else {
          (qe = 6), (We = null);
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        We = t;
        return;
      }
      We = t = e;
    } while (t !== null);
    qe === 0 && (qe = 5);
  }
  function rr(e, t, n) {
    var r = ke,
      a = Dt.transition;
    try {
      (Dt.transition = null), (ke = 1), Gm(e, t, n, r);
    } finally {
      (Dt.transition = a), (ke = r);
    }
    return null;
  }
  function Gm(e, t, n, r) {
    do Ir();
    while (zn !== null);
    if ((Ne & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var a = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(s(177));
    (e.callbackNode = null), (e.callbackPriority = 0);
    var i = n.lanes | n.childLanes;
    if (
      (_p(e, i),
      e === Ze && ((We = Ze = null), (rt = 0)),
      ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
        Hs ||
        ((Hs = !0),
        hd(Jo, function () {
          return Ir(), null;
        })),
      (i = (n.flags & 15990) !== 0),
      (n.subtreeFlags & 15990) !== 0 || i)
    ) {
      (i = Dt.transition), (Dt.transition = null);
      var p = ke;
      ke = 1;
      var x = Ne;
      (Ne |= 4),
        (Ha.current = null),
        Hm(e, n),
        td(n, e),
        mm(Zl),
        (rs = !!Jl),
        (Zl = Jl = null),
        (e.current = n),
        Vm(n),
        vp(),
        (Ne = x),
        (ke = p),
        (Dt.transition = i);
    } else e.current = n;
    if (
      (Hs && ((Hs = !1), (zn = e), (Vs = a)),
      (i = e.pendingLanes),
      i === 0 && (In = null),
      Np(n.stateNode),
      yt(e, Be()),
      t !== null)
    )
      for (r = e.onRecoverableError, n = 0; n < t.length; n++)
        (a = t[n]), r(a.value, { componentStack: a.stack, digest: a.digest });
    if (Us) throw ((Us = !1), (e = $a), ($a = null), e);
    return (
      (Vs & 1) !== 0 && e.tag !== 0 && Ir(),
      (i = e.pendingLanes),
      (i & 1) !== 0 ? (e === Qa ? Ao++ : ((Ao = 0), (Qa = e))) : (Ao = 0),
      An(),
      null
    );
  }
  function Ir() {
    if (zn !== null) {
      var e = Xi(Vs),
        t = Dt.transition,
        n = ke;
      try {
        if (((Dt.transition = null), (ke = 16 > e ? 16 : e), zn === null))
          var r = !1;
        else {
          if (((e = zn), (zn = null), (Vs = 0), (Ne & 6) !== 0))
            throw Error(s(331));
          var a = Ne;
          for (Ne |= 4, K = e.current; K !== null; ) {
            var i = K,
              p = i.child;
            if ((K.flags & 16) !== 0) {
              var x = i.deletions;
              if (x !== null) {
                for (var b = 0; b < x.length; b++) {
                  var C = x[b];
                  for (K = C; K !== null; ) {
                    var B = K;
                    switch (B.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Co(8, B, i);
                    }
                    var H = B.child;
                    if (H !== null) (H.return = B), (K = H);
                    else
                      for (; K !== null; ) {
                        B = K;
                        var M = B.sibling,
                          Z = B.return;
                        if ((Ju(B), B === C)) {
                          K = null;
                          break;
                        }
                        if (M !== null) {
                          (M.return = Z), (K = M);
                          break;
                        }
                        K = Z;
                      }
                  }
                }
                var X = i.alternate;
                if (X !== null) {
                  var se = X.child;
                  if (se !== null) {
                    X.child = null;
                    do {
                      var Ue = se.sibling;
                      (se.sibling = null), (se = Ue);
                    } while (se !== null);
                  }
                }
                K = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && p !== null)
              (p.return = i), (K = p);
            else
              e: for (; K !== null; ) {
                if (((i = K), (i.flags & 2048) !== 0))
                  switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Co(9, i, i.return);
                  }
                var k = i.sibling;
                if (k !== null) {
                  (k.return = i.return), (K = k);
                  break e;
                }
                K = i.return;
              }
          }
          var N = e.current;
          for (K = N; K !== null; ) {
            p = K;
            var E = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && E !== null)
              (E.return = p), (K = E);
            else
              e: for (p = N; K !== null; ) {
                if (((x = K), (x.flags & 2048) !== 0))
                  try {
                    switch (x.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ls(9, x);
                    }
                  } catch (ae) {
                    Le(x, x.return, ae);
                  }
                if (x === p) {
                  K = null;
                  break e;
                }
                var W = x.sibling;
                if (W !== null) {
                  (W.return = x.return), (K = W);
                  break e;
                }
                K = x.return;
              }
          }
          if (
            ((Ne = a),
            An(),
            qt && typeof qt.onPostCommitFiberRoot == "function")
          )
            try {
              qt.onPostCommitFiberRoot(Zo, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        (ke = n), (Dt.transition = t);
      }
    }
    return !1;
  }
  function fd(e, t, n) {
    (t = Ar(n, t)),
      (t = Au(e, t, 1)),
      (e = Tn(e, t, 1)),
      (t = dt()),
      e !== null && (Xr(e, 1, t), yt(e, t));
  }
  function Le(e, t, n) {
    if (e.tag === 3) fd(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          fd(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (In === null || !In.has(r)))
          ) {
            (e = Ar(n, e)),
              (e = Pu(t, e, 1)),
              (t = Tn(t, e, 1)),
              (e = dt()),
              t !== null && (Xr(t, 1, e), yt(t, e));
            break;
          }
        }
        t = t.return;
      }
  }
  function Ym(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
      (t = dt()),
      (e.pingedLanes |= e.suspendedLanes & n),
      Ze === e &&
        (rt & n) === n &&
        (qe === 4 || (qe === 3 && (rt & 130023424) === rt && 500 > Be() - Wa)
          ? nr(e, 0)
          : (Va |= n)),
      yt(e, t);
  }
  function pd(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = Xo), (Xo <<= 1), (Xo & 130023424) === 0 && (Xo = 4194304)));
    var n = dt();
    (e = an(e, t)), e !== null && (Xr(e, t, n), yt(e, n));
  }
  function Jm(e) {
    var t = e.memoizedState,
      n = 0;
    t !== null && (n = t.retryLane), pd(e, n);
  }
  function Zm(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          a = e.memoizedState;
        a !== null && (n = a.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(s(314));
    }
    r !== null && r.delete(t), pd(e, n);
  }
  var md;
  md = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || pt.current) ht = !0;
      else {
        if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
          return (ht = !1), Lm(e, t, n);
        ht = (e.flags & 131072) !== 0;
      }
    else (ht = !1), Ie && (t.flags & 1048576) !== 0 && qc(t, bs, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var r = t.type;
        Ds(e, t), (e = t.pendingProps);
        var a = Nr(t, st.current);
        _r(t, n), (a = ba(null, t, r, e, a, n));
        var i = Na();
        return (
          (t.flags |= 1),
          typeof a == "object" &&
          a !== null &&
          typeof a.render == "function" &&
          a.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              mt(r) ? ((i = !0), xs(t)) : (i = !1),
              (t.memoizedState =
                a.state !== null && a.state !== void 0 ? a.state : null),
              ma(t),
              (a.updater = Is),
              (t.stateNode = a),
              (a._reactInternals = t),
              _a(t, r, e, n),
              (t = Ta(null, t, r, !0, i, n)))
            : ((t.tag = 0), Ie && i && oa(t), ut(null, t, a, n), (t = t.child)),
          t
        );
      case 16:
        r = t.elementType;
        e: {
          switch (
            (Ds(e, t),
            (e = t.pendingProps),
            (a = r._init),
            (r = a(r._payload)),
            (t.type = r),
            (a = t.tag = Xm(r)),
            (e = Ut(r, e)),
            a)
          ) {
            case 0:
              t = Pa(null, t, r, e, n);
              break e;
            case 1:
              t = Bu(null, t, r, e, n);
              break e;
            case 11:
              t = zu(null, t, r, e, n);
              break e;
            case 14:
              t = Du(null, t, r, Ut(r.type, e), n);
              break e;
          }
          throw Error(s(306, r, ""));
        }
        return t;
      case 0:
        return (
          (r = t.type),
          (a = t.pendingProps),
          (a = t.elementType === r ? a : Ut(r, a)),
          Pa(e, t, r, a, n)
        );
      case 1:
        return (
          (r = t.type),
          (a = t.pendingProps),
          (a = t.elementType === r ? a : Ut(r, a)),
          Bu(e, t, r, a, n)
        );
      case 3:
        e: {
          if ((Uu(t), e === null)) throw Error(s(387));
          (r = t.pendingProps),
            (i = t.memoizedState),
            (a = i.element),
            nu(e, t),
            Cs(t, r, null, n);
          var p = t.memoizedState;
          if (((r = p.element), i.isDehydrated))
            if (
              ((i = {
                element: r,
                isDehydrated: !1,
                cache: p.cache,
                pendingSuspenseBoundaries: p.pendingSuspenseBoundaries,
                transitions: p.transitions,
              }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              (a = Ar(Error(s(423)), t)), (t = Hu(e, t, r, n, a));
              break e;
            } else if (r !== a) {
              (a = Ar(Error(s(424)), t)), (t = Hu(e, t, r, n, a));
              break e;
            } else
              for (
                Ct = Cn(t.stateNode.containerInfo.firstChild),
                  Et = t,
                  Ie = !0,
                  Bt = null,
                  n = eu(t, null, r, n),
                  t.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
          else {
            if ((jr(), r === a)) {
              t = un(e, t, n);
              break e;
            }
            ut(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          su(t),
          e === null && aa(t),
          (r = t.type),
          (a = t.pendingProps),
          (i = e !== null ? e.memoizedProps : null),
          (p = a.children),
          Kl(r, a) ? (p = null) : i !== null && Kl(r, i) && (t.flags |= 32),
          Fu(e, t),
          ut(e, t, p, n),
          t.child
        );
      case 6:
        return e === null && aa(t), null;
      case 13:
        return Vu(e, t, n);
      case 4:
        return (
          ha(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = Er(t, null, r, n)) : ut(e, t, r, n),
          t.child
        );
      case 11:
        return (
          (r = t.type),
          (a = t.pendingProps),
          (a = t.elementType === r ? a : Ut(r, a)),
          zu(e, t, r, a, n)
        );
      case 7:
        return ut(e, t, t.pendingProps, n), t.child;
      case 8:
        return ut(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return ut(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (
            ((r = t.type._context),
            (a = t.pendingProps),
            (i = t.memoizedProps),
            (p = a.value),
            Pe(ks, r._currentValue),
            (r._currentValue = p),
            i !== null)
          )
            if (Ft(i.value, p)) {
              if (i.children === a.children && !pt.current) {
                t = un(e, t, n);
                break e;
              }
            } else
              for (i = t.child, i !== null && (i.return = t); i !== null; ) {
                var x = i.dependencies;
                if (x !== null) {
                  p = i.child;
                  for (var b = x.firstContext; b !== null; ) {
                    if (b.context === r) {
                      if (i.tag === 1) {
                        (b = cn(-1, n & -n)), (b.tag = 2);
                        var C = i.updateQueue;
                        if (C !== null) {
                          C = C.shared;
                          var B = C.pending;
                          B === null
                            ? (b.next = b)
                            : ((b.next = B.next), (B.next = b)),
                            (C.pending = b);
                        }
                      }
                      (i.lanes |= n),
                        (b = i.alternate),
                        b !== null && (b.lanes |= n),
                        fa(i.return, n, t),
                        (x.lanes |= n);
                      break;
                    }
                    b = b.next;
                  }
                } else if (i.tag === 10) p = i.type === t.type ? null : i.child;
                else if (i.tag === 18) {
                  if (((p = i.return), p === null)) throw Error(s(341));
                  (p.lanes |= n),
                    (x = p.alternate),
                    x !== null && (x.lanes |= n),
                    fa(p, n, t),
                    (p = i.sibling);
                } else p = i.child;
                if (p !== null) p.return = i;
                else
                  for (p = i; p !== null; ) {
                    if (p === t) {
                      p = null;
                      break;
                    }
                    if (((i = p.sibling), i !== null)) {
                      (i.return = p.return), (p = i);
                      break;
                    }
                    p = p.return;
                  }
                i = p;
              }
          ut(e, t, a.children, n), (t = t.child);
        }
        return t;
      case 9:
        return (
          (a = t.type),
          (r = t.pendingProps.children),
          _r(t, n),
          (a = It(a)),
          (r = r(a)),
          (t.flags |= 1),
          ut(e, t, r, n),
          t.child
        );
      case 14:
        return (
          (r = t.type),
          (a = Ut(r, t.pendingProps)),
          (a = Ut(r.type, a)),
          Du(e, t, r, a, n)
        );
      case 15:
        return Mu(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (r = t.type),
          (a = t.pendingProps),
          (a = t.elementType === r ? a : Ut(r, a)),
          Ds(e, t),
          (t.tag = 1),
          mt(r) ? ((e = !0), xs(t)) : (e = !1),
          _r(t, n),
          _u(t, r, a),
          _a(t, r, a, n),
          Ta(null, t, r, !0, e, n)
        );
      case 19:
        return $u(e, t, n);
      case 22:
        return Lu(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function hd(e, t) {
    return Gi(e, t);
  }
  function Km(e, t, n, r) {
    (this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Mt(e, t, n, r) {
    return new Km(e, t, n, r);
  }
  function Ka(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function Xm(e) {
    if (typeof e == "function") return Ka(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Re)) return 11;
      if (e === Ae) return 14;
    }
    return 2;
  }
  function Ln(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = Mt(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function qs(e, t, n, r, a, i) {
    var p = 2;
    if (((r = e), typeof e == "function")) Ka(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else
      e: switch (e) {
        case le:
          return or(n.children, a, i, t);
        case Y:
          (p = 8), (a |= 8);
          break;
        case _e:
          return (
            (e = Mt(12, n, t, a | 2)), (e.elementType = _e), (e.lanes = i), e
          );
        case be:
          return (e = Mt(13, n, t, a)), (e.elementType = be), (e.lanes = i), e;
        case Ce:
          return (e = Mt(19, n, t, a)), (e.elementType = Ce), (e.lanes = i), e;
        case fe:
          return Gs(n, a, i, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case He:
                p = 10;
                break e;
              case Xe:
                p = 9;
                break e;
              case Re:
                p = 11;
                break e;
              case Ae:
                p = 14;
                break e;
              case oe:
                (p = 16), (r = null);
                break e;
            }
          throw Error(s(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = Mt(p, n, t, a)), (t.elementType = e), (t.type = r), (t.lanes = i), t
    );
  }
  function or(e, t, n, r) {
    return (e = Mt(7, e, r, t)), (e.lanes = n), e;
  }
  function Gs(e, t, n, r) {
    return (
      (e = Mt(22, e, r, t)),
      (e.elementType = fe),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function Xa(e, t, n) {
    return (e = Mt(6, e, null, t)), (e.lanes = n), e;
  }
  function ei(e, t, n) {
    return (
      (t = Mt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function eh(e, t, n, r, a) {
    (this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Cl(0)),
      (this.expirationTimes = Cl(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Cl(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = a),
      (this.mutableSourceEagerHydrationData = null);
  }
  function ti(e, t, n, r, a, i, p, x, b) {
    return (
      (e = new eh(e, t, n, x, b)),
      t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
      (i = Mt(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      ma(i),
      e
    );
  }
  function th(e, t, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: Q,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function gd(e) {
    if (!e) return Rn;
    e = e._reactInternals;
    e: {
      if (Qn(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (mt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (mt(n)) return Wc(e, n, t);
    }
    return t;
  }
  function yd(e, t, n, r, a, i, p, x, b) {
    return (
      (e = ti(n, r, !0, e, a, i, p, x, b)),
      (e.context = gd(null)),
      (n = e.current),
      (r = dt()),
      (a = Dn(n)),
      (i = cn(r, a)),
      (i.callback = t ?? null),
      Tn(n, i, a),
      (e.current.lanes = a),
      Xr(e, a, r),
      yt(e, r),
      e
    );
  }
  function Ys(e, t, n, r) {
    var a = t.current,
      i = dt(),
      p = Dn(a);
    return (
      (n = gd(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = cn(i, p)),
      (t.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (t.callback = r),
      (e = Tn(a, t, p)),
      e !== null && (Wt(e, a, p, i), Es(e, a, p)),
      p
    );
  }
  function Js(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function xd(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ni(e, t) {
    xd(e, t), (e = e.alternate) && xd(e, t);
  }
  function nh() {
    return null;
  }
  var vd =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function ri(e) {
    this._internalRoot = e;
  }
  (Zs.prototype.render = ri.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(s(409));
      Ys(e, t, null, null);
    }),
    (Zs.prototype.unmount = ri.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          tr(function () {
            Ys(null, e, null, null);
          }),
            (t[rn] = null);
        }
      });
  function Zs(e) {
    this._internalRoot = e;
  }
  Zs.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = nc();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < kn.length && t !== 0 && t < kn[n].priority; n++);
      kn.splice(n, 0, e), n === 0 && sc(e);
    }
  };
  function oi(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function Ks(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function wd() {}
  function rh(e, t, n, r, a) {
    if (a) {
      if (typeof r == "function") {
        var i = r;
        r = function () {
          var C = Js(p);
          i.call(C);
        };
      }
      var p = yd(t, r, e, 0, null, !1, !1, "", wd);
      return (
        (e._reactRootContainer = p),
        (e[rn] = p.current),
        mo(e.nodeType === 8 ? e.parentNode : e),
        tr(),
        p
      );
    }
    for (; (a = e.lastChild); ) e.removeChild(a);
    if (typeof r == "function") {
      var x = r;
      r = function () {
        var C = Js(b);
        x.call(C);
      };
    }
    var b = ti(e, 0, !1, null, null, !1, !1, "", wd);
    return (
      (e._reactRootContainer = b),
      (e[rn] = b.current),
      mo(e.nodeType === 8 ? e.parentNode : e),
      tr(function () {
        Ys(t, b, n, r);
      }),
      b
    );
  }
  function Xs(e, t, n, r, a) {
    var i = n._reactRootContainer;
    if (i) {
      var p = i;
      if (typeof a == "function") {
        var x = a;
        a = function () {
          var b = Js(p);
          x.call(b);
        };
      }
      Ys(t, p, e, a);
    } else p = rh(n, t, e, a, r);
    return Js(p);
  }
  (ec = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Kr(t.pendingLanes);
          n !== 0 &&
            (_l(t, n | 1),
            yt(t, Be()),
            (Ne & 6) === 0 && ((Or = Be() + 500), An()));
        }
        break;
      case 13:
        tr(function () {
          var r = an(e, 1);
          if (r !== null) {
            var a = dt();
            Wt(r, e, 1, a);
          }
        }),
          ni(e, 1);
    }
  }),
    (Rl = function (e) {
      if (e.tag === 13) {
        var t = an(e, 134217728);
        if (t !== null) {
          var n = dt();
          Wt(t, e, 134217728, n);
        }
        ni(e, 134217728);
      }
    }),
    (tc = function (e) {
      if (e.tag === 13) {
        var t = Dn(e),
          n = an(e, t);
        if (n !== null) {
          var r = dt();
          Wt(n, e, t, r);
        }
        ni(e, t);
      }
    }),
    (nc = function () {
      return ke;
    }),
    (rc = function (e, t) {
      var n = ke;
      try {
        return (ke = e), t();
      } finally {
        ke = n;
      }
    }),
    (Yr = function (e, t, n) {
      switch (t) {
        case "input":
          if ((en(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var a = gs(r);
                if (!a) throw Error(s(90));
                ft(r), en(r, a);
              }
            }
          }
          break;
        case "textarea":
          $o(e, n);
          break;
        case "select":
          (t = n.value), t != null && mn(e, !!n.multiple, t, !1);
      }
    }),
    ($e = Ya),
    (ot = tr);
  var oh = { usingClientEntryPoint: !1, Events: [yo, wr, gs, he, Fe, Ya] },
    Po = {
      findFiberByHostInstance: qn,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    sh = {
      bundleType: Po.bundleType,
      version: Po.version,
      rendererPackageName: Po.rendererPackageName,
      rendererConfig: Po.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: U.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return (e = Qi(e)), e === null ? null : e.stateNode;
      },
      findFiberByHostInstance: Po.findFiberByHostInstance || nh,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var el = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!el.isDisabled && el.supportsFiber)
      try {
        (Zo = el.inject(sh)), (qt = el);
      } catch {}
  }
  return (
    (xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oh),
    (xt.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!oi(t)) throw Error(s(200));
      return th(e, t, null, n);
    }),
    (xt.createRoot = function (e, t) {
      if (!oi(e)) throw Error(s(299));
      var n = !1,
        r = "",
        a = vd;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (a = t.onRecoverableError)),
        (t = ti(e, 1, !1, null, null, n, !1, r, a)),
        (e[rn] = t.current),
        mo(e.nodeType === 8 ? e.parentNode : e),
        new ri(t)
      );
    }),
    (xt.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(s(188))
          : ((e = Object.keys(e).join(",")), Error(s(268, e)));
      return (e = Qi(t)), (e = e === null ? null : e.stateNode), e;
    }),
    (xt.flushSync = function (e) {
      return tr(e);
    }),
    (xt.hydrate = function (e, t, n) {
      if (!Ks(t)) throw Error(s(200));
      return Xs(null, e, t, !0, n);
    }),
    (xt.hydrateRoot = function (e, t, n) {
      if (!oi(e)) throw Error(s(405));
      var r = (n != null && n.hydratedSources) || null,
        a = !1,
        i = "",
        p = vd;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (a = !0),
          n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (p = n.onRecoverableError)),
        (t = yd(t, null, e, 1, n ?? null, a, !1, i, p)),
        (e[rn] = t.current),
        mo(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          (n = r[e]),
            (a = n._getVersion),
            (a = a(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, a])
              : t.mutableSourceEagerHydrationData.push(n, a);
      return new Zs(t);
    }),
    (xt.render = function (e, t, n) {
      if (!Ks(t)) throw Error(s(200));
      return Xs(null, e, t, !1, n);
    }),
    (xt.unmountComponentAtNode = function (e) {
      if (!Ks(e)) throw Error(s(40));
      return e._reactRootContainer
        ? (tr(function () {
            Xs(null, null, e, !1, function () {
              (e._reactRootContainer = null), (e[rn] = null);
            });
          }),
          !0)
        : !1;
    }),
    (xt.unstable_batchedUpdates = Ya),
    (xt.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!Ks(n)) throw Error(s(200));
      if (e == null || e._reactInternals === void 0) throw Error(s(38));
      return Xs(e, t, n, !1, r);
    }),
    (xt.version = "18.3.1-next-f1338f8080-20240426"),
    xt
  );
}
var _d;
function sf() {
  if (_d) return ai.exports;
  _d = 1;
  function o() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (l) {
        console.error(l);
      }
  }
  return o(), (ai.exports = ph()), ai.exports;
}
var Rd;
function mh() {
  if (Rd) return tl;
  Rd = 1;
  var o = sf();
  return (tl.createRoot = o.createRoot), (tl.hydrateRoot = o.hydrateRoot), tl;
}
var hh = mh(),
  z = ji();
const L = of(z),
  lf = ah({ __proto__: null, default: L }, [z]);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const gh = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  yh = (o) =>
    o.replace(/^([A-Z])|[\s-_]+(\w)/g, (l, s, u) =>
      u ? u.toUpperCase() : s.toLowerCase()
    ),
  Ad = (o) => {
    const l = yh(o);
    return l.charAt(0).toUpperCase() + l.slice(1);
  },
  af = (...o) =>
    o
      .filter((l, s, u) => !!l && l.trim() !== "" && u.indexOf(l) === s)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var xh = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const vh = z.forwardRef(
  (
    {
      color: o = "currentColor",
      size: l = 24,
      strokeWidth: s = 2,
      absoluteStrokeWidth: u,
      className: d = "",
      children: f,
      iconNode: m,
      ...g
    },
    v
  ) =>
    z.createElement(
      "svg",
      {
        ref: v,
        ...xh,
        width: l,
        height: l,
        stroke: o,
        strokeWidth: u ? (Number(s) * 24) / Number(l) : s,
        className: af("lucide", d),
        ...g,
      },
      [
        ...m.map(([y, w]) => z.createElement(y, w)),
        ...(Array.isArray(f) ? f : [f]),
      ]
    )
);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ee = (o, l) => {
  const s = z.forwardRef(({ className: u, ...d }, f) =>
    z.createElement(vh, {
      ref: f,
      iconNode: l,
      className: af(`lucide-${gh(Ad(o))}`, `lucide-${o}`, u),
      ...d,
    })
  );
  return (s.displayName = Ad(o)), s;
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const wh = [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv",
      },
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
  ],
  cf = Ee("award", wh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const bh = [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y",
      },
    ],
  ],
  pn = Ee("book-open", bh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Nh = [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    [
      "rect",
      { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" },
    ],
    ["path", { d: "M3 10h18", key: "8toen8" }],
  ],
  Sh = Ee("calendar", Nh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const kh = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  Fr = Ee("check", kh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const jh = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]],
  Eh = Ee("chevron-down", jh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ch = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }],
  ],
  uf = Ee("clock", Ch);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _h = [
    [
      "rect",
      { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" },
    ],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
  ],
  Rh = Ee("credit-card", _h);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ah = [
    [
      "path",
      {
        d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
        key: "1vdc57",
      },
    ],
    ["path", { d: "M5 21h14", key: "11awu3" }],
  ],
  Ei = Ee("crown", Ah);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ph = [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
        key: "ct8e1f",
      },
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        key: "13bj9a",
      },
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ],
  Pd = Ee("eye-off", Ph);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Th = [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ],
  Td = Ee("eye", Th);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Oh = [
    [
      "path",
      {
        d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
        key: "1rqfz7",
      },
    ],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }],
  ],
  Oo = Ee("file-text", Oh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ih = [
    [
      "path",
      {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky",
      },
    ],
  ],
  zh = Ee("heart", Ih);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Dh = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }],
  ],
  Mh = Ee("info", Dh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Lh = [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb",
      },
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }],
  ],
  Fh = Ee("lightbulb", Lh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bh = [
    [
      "rect",
      {
        width: "18",
        height: "11",
        x: "3",
        y: "11",
        rx: "2",
        ry: "2",
        key: "1w4ew1",
      },
    ],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }],
  ],
  ul = Ee("lock", Bh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Uh = [
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
    ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
    ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }],
  ],
  Od = Ee("log-out", Uh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Hh = [
    [
      "rect",
      { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" },
    ],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
  ],
  df = Ee("mail", Hh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Vh = [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z",
      },
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ],
  Wh = Ee("map-pin", Vh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $h = [
    ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
    ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
    ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
  ],
  Qh = Ee("menu", $h);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qh = [
    [
      "path",
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5",
      },
    ],
  ],
  Gh = Ee("phone", qh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Yh = [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
  ],
  Jh = Ee("search", Yh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zh = [
    ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
    ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
    [
      "path",
      {
        d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
        key: "9zh506",
      },
    ],
  ],
  lr = Ee("shopping-cart", Zh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Kh = [
    [
      "path",
      {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx",
      },
    ],
    ["path", { d: "M20 3v4", key: "1olli1" }],
    ["path", { d: "M22 5h-4", key: "1gvqau" }],
    ["path", { d: "M4 17v2", key: "vumght" }],
    ["path", { d: "M5 18H3", key: "zchphs" }],
  ],
  Ci = Ee("sparkles", Kh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xh = [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s",
      },
    ],
  ],
  ml = Ee("star", Xh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const e0 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ],
  t0 = Ee("target", e0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const n0 = [
    ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
    ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }],
  ],
  r0 = Ee("trending-up", n0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const o0 = [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
  ],
  Do = Ee("user", o0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const s0 = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }],
  ],
  ff = Ee("users", s0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const l0 = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  _i = Ee("x", l0);
function pf({
  rating: o,
  maxRating: l = 5,
  size: s = "md",
  interactive: u = !1,
  onRate: d,
}) {
  const f = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };
  return c.jsx("div", {
    className: "flex gap-1",
    children: Array.from({ length: l }, (m, g) => g + 1).map((m) =>
      c.jsx(
        "button",
        {
          onClick: () => u && d?.(m),
          disabled: !u,
          className: `${
            u ? "cursor-pointer hover:scale-110" : "cursor-default"
          } transition-transform`,
          children: c.jsx(ml, {
            className: `${f[s]} ${
              m <= o
                ? "fill-amber-400 text-amber-400"
                : "fill-none text-gray-300"
            }`,
          }),
        },
        m
      )
    ),
  });
}
const a0 =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";
function dl(o) {
  const [l, s] = z.useState(!1),
    u = () => {
      s(!0);
    },
    { src: d, alt: f, style: m, className: g, ...v } = o;
  return l
    ? c.jsx("div", {
        className: `inline-block bg-gray-100 text-center align-middle ${
          g ?? ""
        }`,
        style: m,
        children: c.jsx("div", {
          className: "flex items-center justify-center w-full h-full",
          children: c.jsx("img", {
            src: a0,
            alt: "Error loading image",
            ...v,
            "data-original-url": d,
          }),
        }),
      })
    : c.jsx("img", {
        src: d,
        alt: f,
        className: g,
        style: m,
        ...v,
        onError: u,
      });
}
function Ri(o, l = []) {
  let s = [];
  function u(f, m) {
    const g = z.createContext(m),
      v = s.length;
    s = [...s, m];
    const y = (h) => {
      const { scope: A, children: F, ...j } = h,
        T = A?.[o]?.[v] || g,
        R = z.useMemo(() => j, Object.values(j));
      return c.jsx(T.Provider, { value: R, children: F });
    };
    y.displayName = f + "Provider";
    function w(h, A) {
      const F = A?.[o]?.[v] || g,
        j = z.useContext(F);
      if (j) return j;
      if (m !== void 0) return m;
      throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return [y, w];
  }
  const d = () => {
    const f = s.map((m) => z.createContext(m));
    return function (g) {
      const v = g?.[o] || f;
      return z.useMemo(() => ({ [`__scope${o}`]: { ...g, [o]: v } }), [g, v]);
    };
  };
  return (d.scopeName = o), [u, i0(d, ...l)];
}
function i0(...o) {
  const l = o[0];
  if (o.length === 1) return l;
  const s = () => {
    const u = o.map((d) => ({ useScope: d(), scopeName: d.scopeName }));
    return function (f) {
      const m = u.reduce((g, { useScope: v, scopeName: y }) => {
        const h = v(f)[`__scope${y}`];
        return { ...g, ...h };
      }, {});
      return z.useMemo(() => ({ [`__scope${l.scopeName}`]: m }), [m]);
    };
  };
  return (s.scopeName = l.scopeName), s;
}
function Id(o, l) {
  if (typeof o == "function") return o(l);
  o != null && (o.current = l);
}
function Ai(...o) {
  return (l) => {
    let s = !1;
    const u = o.map((d) => {
      const f = Id(d, l);
      return !s && typeof f == "function" && (s = !0), f;
    });
    if (s)
      return () => {
        for (let d = 0; d < u.length; d++) {
          const f = u[d];
          typeof f == "function" ? f() : Id(o[d], null);
        }
      };
  };
}
function Mo(...o) {
  return z.useCallback(Ai(...o), o);
}
function zd(o) {
  const l = c0(o),
    s = z.forwardRef((u, d) => {
      const { children: f, ...m } = u,
        g = z.Children.toArray(f),
        v = g.find(d0);
      if (v) {
        const y = v.props.children,
          w = g.map((h) =>
            h === v
              ? z.Children.count(y) > 1
                ? z.Children.only(null)
                : z.isValidElement(y)
                ? y.props.children
                : null
              : h
          );
        return c.jsx(l, {
          ...m,
          ref: d,
          children: z.isValidElement(y) ? z.cloneElement(y, void 0, w) : null,
        });
      }
      return c.jsx(l, { ...m, ref: d, children: f });
    });
  return (s.displayName = `${o}.Slot`), s;
}
function c0(o) {
  const l = z.forwardRef((s, u) => {
    const { children: d, ...f } = s;
    if (z.isValidElement(d)) {
      const m = p0(d),
        g = f0(f, d.props);
      return (
        d.type !== z.Fragment && (g.ref = u ? Ai(u, m) : m),
        z.cloneElement(d, g)
      );
    }
    return z.Children.count(d) > 1 ? z.Children.only(null) : null;
  });
  return (l.displayName = `${o}.SlotClone`), l;
}
var u0 = Symbol("radix.slottable");
function d0(o) {
  return (
    z.isValidElement(o) &&
    typeof o.type == "function" &&
    "__radixId" in o.type &&
    o.type.__radixId === u0
  );
}
function f0(o, l) {
  const s = { ...l };
  for (const u in l) {
    const d = o[u],
      f = l[u];
    /^on[A-Z]/.test(u)
      ? d && f
        ? (s[u] = (...g) => {
            const v = f(...g);
            return d(...g), v;
          })
        : d && (s[u] = d)
      : u === "style"
      ? (s[u] = { ...d, ...f })
      : u === "className" && (s[u] = [d, f].filter(Boolean).join(" "));
  }
  return { ...o, ...s };
}
function p0(o) {
  let l = Object.getOwnPropertyDescriptor(o.props, "ref")?.get,
    s = l && "isReactWarning" in l && l.isReactWarning;
  return s
    ? o.ref
    : ((l = Object.getOwnPropertyDescriptor(o, "ref")?.get),
      (s = l && "isReactWarning" in l && l.isReactWarning),
      s ? o.props.ref : o.props.ref || o.ref);
}
function m0(o) {
  const l = o + "CollectionProvider",
    [s, u] = Ri(l),
    [d, f] = s(l, { collectionRef: { current: null }, itemMap: new Map() }),
    m = (T) => {
      const { scope: R, children: D } = T,
        G = L.useRef(null),
        J = L.useRef(new Map()).current;
      return c.jsx(d, { scope: R, itemMap: J, collectionRef: G, children: D });
    };
  m.displayName = l;
  const g = o + "CollectionSlot",
    v = zd(g),
    y = L.forwardRef((T, R) => {
      const { scope: D, children: G } = T,
        J = f(g, D),
        U = Mo(R, J.collectionRef);
      return c.jsx(v, { ref: U, children: G });
    });
  y.displayName = g;
  const w = o + "CollectionItemSlot",
    h = "data-radix-collection-item",
    A = zd(w),
    F = L.forwardRef((T, R) => {
      const { scope: D, children: G, ...J } = T,
        U = L.useRef(null),
        O = Mo(R, U),
        Q = f(w, D);
      return (
        L.useEffect(
          () => (
            Q.itemMap.set(U, { ref: U, ...J }), () => void Q.itemMap.delete(U)
          )
        ),
        c.jsx(A, { [h]: "", ref: O, children: G })
      );
    });
  F.displayName = w;
  function j(T) {
    const R = f(o + "CollectionConsumer", T);
    return L.useCallback(() => {
      const G = R.collectionRef.current;
      if (!G) return [];
      const J = Array.from(G.querySelectorAll(`[${h}]`));
      return Array.from(R.itemMap.values()).sort(
        (Q, le) => J.indexOf(Q.ref.current) - J.indexOf(le.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return [{ Provider: m, Slot: y, ItemSlot: F }, j, u];
}
function mf(o, l, { checkForDefaultPrevented: s = !0 } = {}) {
  return function (d) {
    if ((o?.(d), s === !1 || !d.defaultPrevented)) return l?.(d);
  };
}
var Lo = globalThis?.document ? z.useLayoutEffect : () => {},
  h0 = lf[" useInsertionEffect ".trim().toString()] || Lo;
function Pi({ prop: o, defaultProp: l, onChange: s = () => {}, caller: u }) {
  const [d, f, m] = g0({ defaultProp: l, onChange: s }),
    g = o !== void 0,
    v = g ? o : d;
  {
    const w = z.useRef(o !== void 0);
    z.useEffect(() => {
      const h = w.current;
      h !== g &&
        console.warn(
          `${u} is changing from ${h ? "controlled" : "uncontrolled"} to ${
            g ? "controlled" : "uncontrolled"
          }. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        ),
        (w.current = g);
    }, [g, u]);
  }
  const y = z.useCallback(
    (w) => {
      if (g) {
        const h = y0(w) ? w(o) : w;
        h !== o && m.current?.(h);
      } else f(w);
    },
    [g, o, f, m]
  );
  return [v, y];
}
function g0({ defaultProp: o, onChange: l }) {
  const [s, u] = z.useState(o),
    d = z.useRef(s),
    f = z.useRef(l);
  return (
    h0(() => {
      f.current = l;
    }, [l]),
    z.useEffect(() => {
      d.current !== s && (f.current?.(s), (d.current = s));
    }, [s, d]),
    [s, u, f]
  );
}
function y0(o) {
  return typeof o == "function";
}
var x0 = sf();
const v0 = of(x0);
function w0(o) {
  const l = b0(o),
    s = z.forwardRef((u, d) => {
      const { children: f, ...m } = u,
        g = z.Children.toArray(f),
        v = g.find(S0);
      if (v) {
        const y = v.props.children,
          w = g.map((h) =>
            h === v
              ? z.Children.count(y) > 1
                ? z.Children.only(null)
                : z.isValidElement(y)
                ? y.props.children
                : null
              : h
          );
        return c.jsx(l, {
          ...m,
          ref: d,
          children: z.isValidElement(y) ? z.cloneElement(y, void 0, w) : null,
        });
      }
      return c.jsx(l, { ...m, ref: d, children: f });
    });
  return (s.displayName = `${o}.Slot`), s;
}
function b0(o) {
  const l = z.forwardRef((s, u) => {
    const { children: d, ...f } = s;
    if (z.isValidElement(d)) {
      const m = j0(d),
        g = k0(f, d.props);
      return (
        d.type !== z.Fragment && (g.ref = u ? Ai(u, m) : m),
        z.cloneElement(d, g)
      );
    }
    return z.Children.count(d) > 1 ? z.Children.only(null) : null;
  });
  return (l.displayName = `${o}.SlotClone`), l;
}
var N0 = Symbol("radix.slottable");
function S0(o) {
  return (
    z.isValidElement(o) &&
    typeof o.type == "function" &&
    "__radixId" in o.type &&
    o.type.__radixId === N0
  );
}
function k0(o, l) {
  const s = { ...l };
  for (const u in l) {
    const d = o[u],
      f = l[u];
    /^on[A-Z]/.test(u)
      ? d && f
        ? (s[u] = (...g) => {
            const v = f(...g);
            return d(...g), v;
          })
        : d && (s[u] = d)
      : u === "style"
      ? (s[u] = { ...d, ...f })
      : u === "className" && (s[u] = [d, f].filter(Boolean).join(" "));
  }
  return { ...o, ...s };
}
function j0(o) {
  let l = Object.getOwnPropertyDescriptor(o.props, "ref")?.get,
    s = l && "isReactWarning" in l && l.isReactWarning;
  return s
    ? o.ref
    : ((l = Object.getOwnPropertyDescriptor(o, "ref")?.get),
      (s = l && "isReactWarning" in l && l.isReactWarning),
      s ? o.props.ref : o.props.ref || o.ref);
}
var E0 = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  Fo = E0.reduce((o, l) => {
    const s = w0(`Primitive.${l}`),
      u = z.forwardRef((d, f) => {
        const { asChild: m, ...g } = d,
          v = m ? s : l;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          c.jsx(v, { ...g, ref: f })
        );
      });
    return (u.displayName = `Primitive.${l}`), { ...o, [l]: u };
  }, {});
function C0(o, l) {
  return z.useReducer((s, u) => l[s][u] ?? s, o);
}
var hf = (o) => {
  const { present: l, children: s } = o,
    u = _0(l),
    d =
      typeof s == "function" ? s({ present: u.isPresent }) : z.Children.only(s),
    f = Mo(u.ref, R0(d));
  return typeof s == "function" || u.isPresent
    ? z.cloneElement(d, { ref: f })
    : null;
};
hf.displayName = "Presence";
function _0(o) {
  const [l, s] = z.useState(),
    u = z.useRef(null),
    d = z.useRef(o),
    f = z.useRef("none"),
    m = o ? "mounted" : "unmounted",
    [g, v] = C0(m, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    z.useEffect(() => {
      const y = nl(u.current);
      f.current = g === "mounted" ? y : "none";
    }, [g]),
    Lo(() => {
      const y = u.current,
        w = d.current;
      if (w !== o) {
        const A = f.current,
          F = nl(y);
        o
          ? v("MOUNT")
          : F === "none" || y?.display === "none"
          ? v("UNMOUNT")
          : v(w && A !== F ? "ANIMATION_OUT" : "UNMOUNT"),
          (d.current = o);
      }
    }, [o, v]),
    Lo(() => {
      if (l) {
        let y;
        const w = l.ownerDocument.defaultView ?? window,
          h = (F) => {
            const T = nl(u.current).includes(CSS.escape(F.animationName));
            if (F.target === l && T && (v("ANIMATION_END"), !d.current)) {
              const R = l.style.animationFillMode;
              (l.style.animationFillMode = "forwards"),
                (y = w.setTimeout(() => {
                  l.style.animationFillMode === "forwards" &&
                    (l.style.animationFillMode = R);
                }));
            }
          },
          A = (F) => {
            F.target === l && (f.current = nl(u.current));
          };
        return (
          l.addEventListener("animationstart", A),
          l.addEventListener("animationcancel", h),
          l.addEventListener("animationend", h),
          () => {
            w.clearTimeout(y),
              l.removeEventListener("animationstart", A),
              l.removeEventListener("animationcancel", h),
              l.removeEventListener("animationend", h);
          }
        );
      } else v("ANIMATION_END");
    }, [l, v]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(g),
      ref: z.useCallback((y) => {
        (u.current = y ? getComputedStyle(y) : null), s(y);
      }, []),
    }
  );
}
function nl(o) {
  return o?.animationName || "none";
}
function R0(o) {
  let l = Object.getOwnPropertyDescriptor(o.props, "ref")?.get,
    s = l && "isReactWarning" in l && l.isReactWarning;
  return s
    ? o.ref
    : ((l = Object.getOwnPropertyDescriptor(o, "ref")?.get),
      (s = l && "isReactWarning" in l && l.isReactWarning),
      s ? o.props.ref : o.props.ref || o.ref);
}
var A0 = lf[" useId ".trim().toString()] || (() => {}),
  P0 = 0;
function gf(o) {
  const [l, s] = z.useState(A0());
  return (
    Lo(() => {
      s((u) => u ?? String(P0++));
    }, [o]),
    l ? `radix-${l}` : ""
  );
}
var hl = "Collapsible",
  [T0, yf] = Ri(hl),
  [O0, Ti] = T0(hl),
  xf = z.forwardRef((o, l) => {
    const {
        __scopeCollapsible: s,
        open: u,
        defaultOpen: d,
        disabled: f,
        onOpenChange: m,
        ...g
      } = o,
      [v, y] = Pi({ prop: u, defaultProp: d ?? !1, onChange: m, caller: hl });
    return c.jsx(O0, {
      scope: s,
      disabled: f,
      contentId: gf(),
      open: v,
      onOpenToggle: z.useCallback(() => y((w) => !w), [y]),
      children: c.jsx(Fo.div, {
        "data-state": Ii(v),
        "data-disabled": f ? "" : void 0,
        ...g,
        ref: l,
      }),
    });
  });
xf.displayName = hl;
var vf = "CollapsibleTrigger",
  wf = z.forwardRef((o, l) => {
    const { __scopeCollapsible: s, ...u } = o,
      d = Ti(vf, s);
    return c.jsx(Fo.button, {
      type: "button",
      "aria-controls": d.contentId,
      "aria-expanded": d.open || !1,
      "data-state": Ii(d.open),
      "data-disabled": d.disabled ? "" : void 0,
      disabled: d.disabled,
      ...u,
      ref: l,
      onClick: mf(o.onClick, d.onOpenToggle),
    });
  });
wf.displayName = vf;
var Oi = "CollapsibleContent",
  bf = z.forwardRef((o, l) => {
    const { forceMount: s, ...u } = o,
      d = Ti(Oi, o.__scopeCollapsible);
    return c.jsx(hf, {
      present: s || d.open,
      children: ({ present: f }) => c.jsx(I0, { ...u, ref: l, present: f }),
    });
  });
bf.displayName = Oi;
var I0 = z.forwardRef((o, l) => {
  const { __scopeCollapsible: s, present: u, children: d, ...f } = o,
    m = Ti(Oi, s),
    [g, v] = z.useState(u),
    y = z.useRef(null),
    w = Mo(l, y),
    h = z.useRef(0),
    A = h.current,
    F = z.useRef(0),
    j = F.current,
    T = m.open || g,
    R = z.useRef(T),
    D = z.useRef(void 0);
  return (
    z.useEffect(() => {
      const G = requestAnimationFrame(() => (R.current = !1));
      return () => cancelAnimationFrame(G);
    }, []),
    Lo(() => {
      const G = y.current;
      if (G) {
        (D.current = D.current || {
          transitionDuration: G.style.transitionDuration,
          animationName: G.style.animationName,
        }),
          (G.style.transitionDuration = "0s"),
          (G.style.animationName = "none");
        const J = G.getBoundingClientRect();
        (h.current = J.height),
          (F.current = J.width),
          R.current ||
            ((G.style.transitionDuration = D.current.transitionDuration),
            (G.style.animationName = D.current.animationName)),
          v(u);
      }
    }, [m.open, u]),
    c.jsx(Fo.div, {
      "data-state": Ii(m.open),
      "data-disabled": m.disabled ? "" : void 0,
      id: m.contentId,
      hidden: !T,
      ...f,
      ref: w,
      style: {
        "--radix-collapsible-content-height": A ? `${A}px` : void 0,
        "--radix-collapsible-content-width": j ? `${j}px` : void 0,
        ...o.style,
      },
      children: T && d,
    })
  );
});
function Ii(o) {
  return o ? "open" : "closed";
}
var z0 = xf,
  D0 = wf,
  M0 = bf,
  L0 = z.createContext(void 0);
function F0(o) {
  const l = z.useContext(L0);
  return o || l || "ltr";
}
var $t = "Accordion",
  B0 = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"],
  [zi, U0, H0] = m0($t),
  [gl] = Ri($t, [H0, yf]),
  Di = yf(),
  Nf = L.forwardRef((o, l) => {
    const { type: s, ...u } = o,
      d = u,
      f = u;
    return c.jsx(zi.Provider, {
      scope: o.__scopeAccordion,
      children:
        s === "multiple"
          ? c.jsx(Q0, { ...f, ref: l })
          : c.jsx($0, { ...d, ref: l }),
    });
  });
Nf.displayName = $t;
var [Sf, V0] = gl($t),
  [kf, W0] = gl($t, { collapsible: !1 }),
  $0 = L.forwardRef((o, l) => {
    const {
        value: s,
        defaultValue: u,
        onValueChange: d = () => {},
        collapsible: f = !1,
        ...m
      } = o,
      [g, v] = Pi({ prop: s, defaultProp: u ?? "", onChange: d, caller: $t });
    return c.jsx(Sf, {
      scope: o.__scopeAccordion,
      value: L.useMemo(() => (g ? [g] : []), [g]),
      onItemOpen: v,
      onItemClose: L.useCallback(() => f && v(""), [f, v]),
      children: c.jsx(kf, {
        scope: o.__scopeAccordion,
        collapsible: f,
        children: c.jsx(jf, { ...m, ref: l }),
      }),
    });
  }),
  Q0 = L.forwardRef((o, l) => {
    const { value: s, defaultValue: u, onValueChange: d = () => {}, ...f } = o,
      [m, g] = Pi({ prop: s, defaultProp: u ?? [], onChange: d, caller: $t }),
      v = L.useCallback((w) => g((h = []) => [...h, w]), [g]),
      y = L.useCallback((w) => g((h = []) => h.filter((A) => A !== w)), [g]);
    return c.jsx(Sf, {
      scope: o.__scopeAccordion,
      value: m,
      onItemOpen: v,
      onItemClose: y,
      children: c.jsx(kf, {
        scope: o.__scopeAccordion,
        collapsible: !0,
        children: c.jsx(jf, { ...f, ref: l }),
      }),
    });
  }),
  [q0, yl] = gl($t),
  jf = L.forwardRef((o, l) => {
    const {
        __scopeAccordion: s,
        disabled: u,
        dir: d,
        orientation: f = "vertical",
        ...m
      } = o,
      g = L.useRef(null),
      v = Mo(g, l),
      y = U0(s),
      h = F0(d) === "ltr",
      A = mf(o.onKeyDown, (F) => {
        if (!B0.includes(F.key)) return;
        const j = F.target,
          T = y().filter((Y) => !Y.ref.current?.disabled),
          R = T.findIndex((Y) => Y.ref.current === j),
          D = T.length;
        if (R === -1) return;
        F.preventDefault();
        let G = R;
        const J = 0,
          U = D - 1,
          O = () => {
            (G = R + 1), G > U && (G = J);
          },
          Q = () => {
            (G = R - 1), G < J && (G = U);
          };
        switch (F.key) {
          case "Home":
            G = J;
            break;
          case "End":
            G = U;
            break;
          case "ArrowRight":
            f === "horizontal" && (h ? O() : Q());
            break;
          case "ArrowDown":
            f === "vertical" && O();
            break;
          case "ArrowLeft":
            f === "horizontal" && (h ? Q() : O());
            break;
          case "ArrowUp":
            f === "vertical" && Q();
            break;
        }
        const le = G % D;
        T[le].ref.current?.focus();
      });
    return c.jsx(q0, {
      scope: s,
      disabled: u,
      direction: d,
      orientation: f,
      children: c.jsx(zi.Slot, {
        scope: s,
        children: c.jsx(Fo.div, {
          ...m,
          "data-orientation": f,
          ref: v,
          onKeyDown: u ? void 0 : A,
        }),
      }),
    });
  }),
  fl = "AccordionItem",
  [G0, Mi] = gl(fl),
  Ef = L.forwardRef((o, l) => {
    const { __scopeAccordion: s, value: u, ...d } = o,
      f = yl(fl, s),
      m = V0(fl, s),
      g = Di(s),
      v = gf(),
      y = (u && m.value.includes(u)) || !1,
      w = f.disabled || o.disabled;
    return c.jsx(G0, {
      scope: s,
      open: y,
      disabled: w,
      triggerId: v,
      children: c.jsx(z0, {
        "data-orientation": f.orientation,
        "data-state": Tf(y),
        ...g,
        ...d,
        ref: l,
        disabled: w,
        open: y,
        onOpenChange: (h) => {
          h ? m.onItemOpen(u) : m.onItemClose(u);
        },
      }),
    });
  });
Ef.displayName = fl;
var Cf = "AccordionHeader",
  _f = L.forwardRef((o, l) => {
    const { __scopeAccordion: s, ...u } = o,
      d = yl($t, s),
      f = Mi(Cf, s);
    return c.jsx(Fo.h3, {
      "data-orientation": d.orientation,
      "data-state": Tf(f.open),
      "data-disabled": f.disabled ? "" : void 0,
      ...u,
      ref: l,
    });
  });
_f.displayName = Cf;
var gi = "AccordionTrigger",
  Rf = L.forwardRef((o, l) => {
    const { __scopeAccordion: s, ...u } = o,
      d = yl($t, s),
      f = Mi(gi, s),
      m = W0(gi, s),
      g = Di(s);
    return c.jsx(zi.ItemSlot, {
      scope: s,
      children: c.jsx(D0, {
        "aria-disabled": (f.open && !m.collapsible) || void 0,
        "data-orientation": d.orientation,
        id: f.triggerId,
        ...g,
        ...u,
        ref: l,
      }),
    });
  });
Rf.displayName = gi;
var Af = "AccordionContent",
  Pf = L.forwardRef((o, l) => {
    const { __scopeAccordion: s, ...u } = o,
      d = yl($t, s),
      f = Mi(Af, s),
      m = Di(s);
    return c.jsx(M0, {
      role: "region",
      "aria-labelledby": f.triggerId,
      "data-orientation": d.orientation,
      ...m,
      ...u,
      ref: l,
      style: {
        "--radix-accordion-content-height":
          "var(--radix-collapsible-content-height)",
        "--radix-accordion-content-width":
          "var(--radix-collapsible-content-width)",
        ...o.style,
      },
    });
  });
Pf.displayName = Af;
function Tf(o) {
  return o ? "open" : "closed";
}
var Y0 = Nf,
  J0 = Ef,
  Z0 = _f,
  K0 = Rf,
  X0 = Pf;
function Of(o) {
  var l,
    s,
    u = "";
  if (typeof o == "string" || typeof o == "number") u += o;
  else if (typeof o == "object")
    if (Array.isArray(o)) {
      var d = o.length;
      for (l = 0; l < d; l++)
        o[l] && (s = Of(o[l])) && (u && (u += " "), (u += s));
    } else for (s in o) o[s] && (u && (u += " "), (u += s));
  return u;
}
function eg() {
  for (var o, l, s = 0, u = "", d = arguments.length; s < d; s++)
    (o = arguments[s]) && (l = Of(o)) && (u && (u += " "), (u += l));
  return u;
}
const Li = "-",
  tg = (o) => {
    const l = rg(o),
      { conflictingClassGroups: s, conflictingClassGroupModifiers: u } = o;
    return {
      getClassGroupId: (m) => {
        const g = m.split(Li);
        return g[0] === "" && g.length !== 1 && g.shift(), If(g, l) || ng(m);
      },
      getConflictingClassGroupIds: (m, g) => {
        const v = s[m] || [];
        return g && u[m] ? [...v, ...u[m]] : v;
      },
    };
  },
  If = (o, l) => {
    if (o.length === 0) return l.classGroupId;
    const s = o[0],
      u = l.nextPart.get(s),
      d = u ? If(o.slice(1), u) : void 0;
    if (d) return d;
    if (l.validators.length === 0) return;
    const f = o.join(Li);
    return l.validators.find(({ validator: m }) => m(f))?.classGroupId;
  },
  Dd = /^\[(.+)\]$/,
  ng = (o) => {
    if (Dd.test(o)) {
      const l = Dd.exec(o)[1],
        s = l?.substring(0, l.indexOf(":"));
      if (s) return "arbitrary.." + s;
    }
  },
  rg = (o) => {
    const { theme: l, classGroups: s } = o,
      u = { nextPart: new Map(), validators: [] };
    for (const d in s) yi(s[d], u, d, l);
    return u;
  },
  yi = (o, l, s, u) => {
    o.forEach((d) => {
      if (typeof d == "string") {
        const f = d === "" ? l : Md(l, d);
        f.classGroupId = s;
        return;
      }
      if (typeof d == "function") {
        if (og(d)) {
          yi(d(u), l, s, u);
          return;
        }
        l.validators.push({ validator: d, classGroupId: s });
        return;
      }
      Object.entries(d).forEach(([f, m]) => {
        yi(m, Md(l, f), s, u);
      });
    });
  },
  Md = (o, l) => {
    let s = o;
    return (
      l.split(Li).forEach((u) => {
        s.nextPart.has(u) ||
          s.nextPart.set(u, { nextPart: new Map(), validators: [] }),
          (s = s.nextPart.get(u));
      }),
      s
    );
  },
  og = (o) => o.isThemeGetter,
  sg = (o) => {
    if (o < 1) return { get: () => {}, set: () => {} };
    let l = 0,
      s = new Map(),
      u = new Map();
    const d = (f, m) => {
      s.set(f, m), l++, l > o && ((l = 0), (u = s), (s = new Map()));
    };
    return {
      get(f) {
        let m = s.get(f);
        if (m !== void 0) return m;
        if ((m = u.get(f)) !== void 0) return d(f, m), m;
      },
      set(f, m) {
        s.has(f) ? s.set(f, m) : d(f, m);
      },
    };
  },
  xi = "!",
  vi = ":",
  lg = vi.length,
  ag = (o) => {
    const { prefix: l, experimentalParseClassName: s } = o;
    let u = (d) => {
      const f = [];
      let m = 0,
        g = 0,
        v = 0,
        y;
      for (let j = 0; j < d.length; j++) {
        let T = d[j];
        if (m === 0 && g === 0) {
          if (T === vi) {
            f.push(d.slice(v, j)), (v = j + lg);
            continue;
          }
          if (T === "/") {
            y = j;
            continue;
          }
        }
        T === "[" ? m++ : T === "]" ? m-- : T === "(" ? g++ : T === ")" && g--;
      }
      const w = f.length === 0 ? d : d.substring(v),
        h = ig(w),
        A = h !== w,
        F = y && y > v ? y - v : void 0;
      return {
        modifiers: f,
        hasImportantModifier: A,
        baseClassName: h,
        maybePostfixModifierPosition: F,
      };
    };
    if (l) {
      const d = l + vi,
        f = u;
      u = (m) =>
        m.startsWith(d)
          ? f(m.substring(d.length))
          : {
              isExternal: !0,
              modifiers: [],
              hasImportantModifier: !1,
              baseClassName: m,
              maybePostfixModifierPosition: void 0,
            };
    }
    if (s) {
      const d = u;
      u = (f) => s({ className: f, parseClassName: d });
    }
    return u;
  },
  ig = (o) =>
    o.endsWith(xi)
      ? o.substring(0, o.length - 1)
      : o.startsWith(xi)
      ? o.substring(1)
      : o,
  cg = (o) => {
    const l = Object.fromEntries(o.orderSensitiveModifiers.map((u) => [u, !0]));
    return (u) => {
      if (u.length <= 1) return u;
      const d = [];
      let f = [];
      return (
        u.forEach((m) => {
          m[0] === "[" || l[m] ? (d.push(...f.sort(), m), (f = [])) : f.push(m);
        }),
        d.push(...f.sort()),
        d
      );
    };
  },
  ug = (o) => ({
    cache: sg(o.cacheSize),
    parseClassName: ag(o),
    sortModifiers: cg(o),
    ...tg(o),
  }),
  dg = /\s+/,
  fg = (o, l) => {
    const {
        parseClassName: s,
        getClassGroupId: u,
        getConflictingClassGroupIds: d,
        sortModifiers: f,
      } = l,
      m = [],
      g = o.trim().split(dg);
    let v = "";
    for (let y = g.length - 1; y >= 0; y -= 1) {
      const w = g[y],
        {
          isExternal: h,
          modifiers: A,
          hasImportantModifier: F,
          baseClassName: j,
          maybePostfixModifierPosition: T,
        } = s(w);
      if (h) {
        v = w + (v.length > 0 ? " " + v : v);
        continue;
      }
      let R = !!T,
        D = u(R ? j.substring(0, T) : j);
      if (!D) {
        if (!R) {
          v = w + (v.length > 0 ? " " + v : v);
          continue;
        }
        if (((D = u(j)), !D)) {
          v = w + (v.length > 0 ? " " + v : v);
          continue;
        }
        R = !1;
      }
      const G = f(A).join(":"),
        J = F ? G + xi : G,
        U = J + D;
      if (m.includes(U)) continue;
      m.push(U);
      const O = d(D, R);
      for (let Q = 0; Q < O.length; ++Q) {
        const le = O[Q];
        m.push(J + le);
      }
      v = w + (v.length > 0 ? " " + v : v);
    }
    return v;
  };
function pg() {
  let o = 0,
    l,
    s,
    u = "";
  for (; o < arguments.length; )
    (l = arguments[o++]) && (s = zf(l)) && (u && (u += " "), (u += s));
  return u;
}
const zf = (o) => {
  if (typeof o == "string") return o;
  let l,
    s = "";
  for (let u = 0; u < o.length; u++)
    o[u] && (l = zf(o[u])) && (s && (s += " "), (s += l));
  return s;
};
function mg(o, ...l) {
  let s,
    u,
    d,
    f = m;
  function m(v) {
    const y = l.reduce((w, h) => h(w), o());
    return (s = ug(y)), (u = s.cache.get), (d = s.cache.set), (f = g), g(v);
  }
  function g(v) {
    const y = u(v);
    if (y) return y;
    const w = fg(v, s);
    return d(v, w), w;
  }
  return function () {
    return f(pg.apply(null, arguments));
  };
}
const Ge = (o) => {
    const l = (s) => s[o] || [];
    return (l.isThemeGetter = !0), l;
  },
  Df = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  Mf = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  hg = /^\d+\/\d+$/,
  gg = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  yg =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  xg = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  vg = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  wg =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  zr = (o) => hg.test(o),
  ye = (o) => !!o && !Number.isNaN(Number(o)),
  Bn = (o) => !!o && Number.isInteger(Number(o)),
  ui = (o) => o.endsWith("%") && ye(o.slice(0, -1)),
  fn = (o) => gg.test(o),
  bg = () => !0,
  Ng = (o) => yg.test(o) && !xg.test(o),
  Lf = () => !1,
  Sg = (o) => vg.test(o),
  kg = (o) => wg.test(o),
  jg = (o) => !ee(o) && !te(o),
  Eg = (o) => Ur(o, Uf, Lf),
  ee = (o) => Df.test(o),
  sr = (o) => Ur(o, Hf, Ng),
  di = (o) => Ur(o, Pg, ye),
  Ld = (o) => Ur(o, Ff, Lf),
  Cg = (o) => Ur(o, Bf, kg),
  rl = (o) => Ur(o, Vf, Sg),
  te = (o) => Mf.test(o),
  Io = (o) => Hr(o, Hf),
  _g = (o) => Hr(o, Tg),
  Fd = (o) => Hr(o, Ff),
  Rg = (o) => Hr(o, Uf),
  Ag = (o) => Hr(o, Bf),
  ol = (o) => Hr(o, Vf, !0),
  Ur = (o, l, s) => {
    const u = Df.exec(o);
    return u ? (u[1] ? l(u[1]) : s(u[2])) : !1;
  },
  Hr = (o, l, s = !1) => {
    const u = Mf.exec(o);
    return u ? (u[1] ? l(u[1]) : s) : !1;
  },
  Ff = (o) => o === "position" || o === "percentage",
  Bf = (o) => o === "image" || o === "url",
  Uf = (o) => o === "length" || o === "size" || o === "bg-size",
  Hf = (o) => o === "length",
  Pg = (o) => o === "number",
  Tg = (o) => o === "family-name",
  Vf = (o) => o === "shadow",
  Og = () => {
    const o = Ge("color"),
      l = Ge("font"),
      s = Ge("text"),
      u = Ge("font-weight"),
      d = Ge("tracking"),
      f = Ge("leading"),
      m = Ge("breakpoint"),
      g = Ge("container"),
      v = Ge("spacing"),
      y = Ge("radius"),
      w = Ge("shadow"),
      h = Ge("inset-shadow"),
      A = Ge("text-shadow"),
      F = Ge("drop-shadow"),
      j = Ge("blur"),
      T = Ge("perspective"),
      R = Ge("aspect"),
      D = Ge("ease"),
      G = Ge("animate"),
      J = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      U = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      O = () => [...U(), te, ee],
      Q = () => ["auto", "hidden", "clip", "visible", "scroll"],
      le = () => ["auto", "contain", "none"],
      Y = () => [te, ee, v],
      _e = () => [zr, "full", "auto", ...Y()],
      He = () => [Bn, "none", "subgrid", te, ee],
      Xe = () => ["auto", { span: ["full", Bn, te, ee] }, Bn, te, ee],
      Re = () => [Bn, "auto", te, ee],
      be = () => ["auto", "min", "max", "fr", te, ee],
      Ce = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      Ae = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      oe = () => ["auto", ...Y()],
      fe = () => [
        zr,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...Y(),
      ],
      P = () => [o, te, ee],
      ne = () => [...U(), Fd, Ld, { position: [te, ee] }],
      $ = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      S = () => ["auto", "cover", "contain", Rg, Eg, { size: [te, ee] }],
      I = () => [ui, Io, sr],
      V = () => ["", "none", "full", y, te, ee],
      q = () => ["", ye, Io, sr],
      re = () => ["solid", "dashed", "dotted", "double"],
      pe = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      ce = () => [ye, ui, Fd, Ld],
      ie = () => ["", "none", j, te, ee],
      we = () => ["none", ye, te, ee],
      ze = () => ["none", ye, te, ee],
      Nt = () => [ye, te, ee],
      ft = () => [zr, "full", ...Y()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [fn],
        breakpoint: [fn],
        color: [bg],
        container: [fn],
        "drop-shadow": [fn],
        ease: ["in", "out", "in-out"],
        font: [jg],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [fn],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [fn],
        shadow: [fn],
        spacing: ["px", ye],
        text: [fn],
        "text-shadow": [fn],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", zr, ee, te, R] }],
        container: ["container"],
        columns: [{ columns: [ye, ee, te, g] }],
        "break-after": [{ "break-after": J() }],
        "break-before": [{ "break-before": J() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: O() }],
        overflow: [{ overflow: Q() }],
        "overflow-x": [{ "overflow-x": Q() }],
        "overflow-y": [{ "overflow-y": Q() }],
        overscroll: [{ overscroll: le() }],
        "overscroll-x": [{ "overscroll-x": le() }],
        "overscroll-y": [{ "overscroll-y": le() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: _e() }],
        "inset-x": [{ "inset-x": _e() }],
        "inset-y": [{ "inset-y": _e() }],
        start: [{ start: _e() }],
        end: [{ end: _e() }],
        top: [{ top: _e() }],
        right: [{ right: _e() }],
        bottom: [{ bottom: _e() }],
        left: [{ left: _e() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [Bn, "auto", te, ee] }],
        basis: [{ basis: [zr, "full", "auto", g, ...Y()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [ye, zr, "auto", "initial", "none", ee] }],
        grow: [{ grow: ["", ye, te, ee] }],
        shrink: [{ shrink: ["", ye, te, ee] }],
        order: [{ order: [Bn, "first", "last", "none", te, ee] }],
        "grid-cols": [{ "grid-cols": He() }],
        "col-start-end": [{ col: Xe() }],
        "col-start": [{ "col-start": Re() }],
        "col-end": [{ "col-end": Re() }],
        "grid-rows": [{ "grid-rows": He() }],
        "row-start-end": [{ row: Xe() }],
        "row-start": [{ "row-start": Re() }],
        "row-end": [{ "row-end": Re() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": be() }],
        "auto-rows": [{ "auto-rows": be() }],
        gap: [{ gap: Y() }],
        "gap-x": [{ "gap-x": Y() }],
        "gap-y": [{ "gap-y": Y() }],
        "justify-content": [{ justify: [...Ce(), "normal"] }],
        "justify-items": [{ "justify-items": [...Ae(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...Ae()] }],
        "align-content": [{ content: ["normal", ...Ce()] }],
        "align-items": [{ items: [...Ae(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...Ae(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": Ce() }],
        "place-items": [{ "place-items": [...Ae(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...Ae()] }],
        p: [{ p: Y() }],
        px: [{ px: Y() }],
        py: [{ py: Y() }],
        ps: [{ ps: Y() }],
        pe: [{ pe: Y() }],
        pt: [{ pt: Y() }],
        pr: [{ pr: Y() }],
        pb: [{ pb: Y() }],
        pl: [{ pl: Y() }],
        m: [{ m: oe() }],
        mx: [{ mx: oe() }],
        my: [{ my: oe() }],
        ms: [{ ms: oe() }],
        me: [{ me: oe() }],
        mt: [{ mt: oe() }],
        mr: [{ mr: oe() }],
        mb: [{ mb: oe() }],
        ml: [{ ml: oe() }],
        "space-x": [{ "space-x": Y() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": Y() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: fe() }],
        w: [{ w: [g, "screen", ...fe()] }],
        "min-w": [{ "min-w": [g, "screen", "none", ...fe()] }],
        "max-w": [
          { "max-w": [g, "screen", "none", "prose", { screen: [m] }, ...fe()] },
        ],
        h: [{ h: ["screen", "lh", ...fe()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...fe()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...fe()] }],
        "font-size": [{ text: ["base", s, Io, sr] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [u, te, di] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              ui,
              ee,
            ],
          },
        ],
        "font-family": [{ font: [_g, ee, l] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [d, te, ee] }],
        "line-clamp": [{ "line-clamp": [ye, "none", te, di] }],
        leading: [{ leading: [f, ...Y()] }],
        "list-image": [{ "list-image": ["none", te, ee] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", te, ee] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: P() }],
        "text-color": [{ text: P() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...re(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [ye, "from-font", "auto", te, sr] },
        ],
        "text-decoration-color": [{ decoration: P() }],
        "underline-offset": [{ "underline-offset": [ye, "auto", te, ee] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: Y() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              te,
              ee,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", te, ee] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: ne() }],
        "bg-repeat": [{ bg: $() }],
        "bg-size": [{ bg: S() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  Bn,
                  te,
                  ee,
                ],
                radial: ["", te, ee],
                conic: [Bn, te, ee],
              },
              Ag,
              Cg,
            ],
          },
        ],
        "bg-color": [{ bg: P() }],
        "gradient-from-pos": [{ from: I() }],
        "gradient-via-pos": [{ via: I() }],
        "gradient-to-pos": [{ to: I() }],
        "gradient-from": [{ from: P() }],
        "gradient-via": [{ via: P() }],
        "gradient-to": [{ to: P() }],
        rounded: [{ rounded: V() }],
        "rounded-s": [{ "rounded-s": V() }],
        "rounded-e": [{ "rounded-e": V() }],
        "rounded-t": [{ "rounded-t": V() }],
        "rounded-r": [{ "rounded-r": V() }],
        "rounded-b": [{ "rounded-b": V() }],
        "rounded-l": [{ "rounded-l": V() }],
        "rounded-ss": [{ "rounded-ss": V() }],
        "rounded-se": [{ "rounded-se": V() }],
        "rounded-ee": [{ "rounded-ee": V() }],
        "rounded-es": [{ "rounded-es": V() }],
        "rounded-tl": [{ "rounded-tl": V() }],
        "rounded-tr": [{ "rounded-tr": V() }],
        "rounded-br": [{ "rounded-br": V() }],
        "rounded-bl": [{ "rounded-bl": V() }],
        "border-w": [{ border: q() }],
        "border-w-x": [{ "border-x": q() }],
        "border-w-y": [{ "border-y": q() }],
        "border-w-s": [{ "border-s": q() }],
        "border-w-e": [{ "border-e": q() }],
        "border-w-t": [{ "border-t": q() }],
        "border-w-r": [{ "border-r": q() }],
        "border-w-b": [{ "border-b": q() }],
        "border-w-l": [{ "border-l": q() }],
        "divide-x": [{ "divide-x": q() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": q() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...re(), "hidden", "none"] }],
        "divide-style": [{ divide: [...re(), "hidden", "none"] }],
        "border-color": [{ border: P() }],
        "border-color-x": [{ "border-x": P() }],
        "border-color-y": [{ "border-y": P() }],
        "border-color-s": [{ "border-s": P() }],
        "border-color-e": [{ "border-e": P() }],
        "border-color-t": [{ "border-t": P() }],
        "border-color-r": [{ "border-r": P() }],
        "border-color-b": [{ "border-b": P() }],
        "border-color-l": [{ "border-l": P() }],
        "divide-color": [{ divide: P() }],
        "outline-style": [{ outline: [...re(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [ye, te, ee] }],
        "outline-w": [{ outline: ["", ye, Io, sr] }],
        "outline-color": [{ outline: P() }],
        shadow: [{ shadow: ["", "none", w, ol, rl] }],
        "shadow-color": [{ shadow: P() }],
        "inset-shadow": [{ "inset-shadow": ["none", h, ol, rl] }],
        "inset-shadow-color": [{ "inset-shadow": P() }],
        "ring-w": [{ ring: q() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: P() }],
        "ring-offset-w": [{ "ring-offset": [ye, sr] }],
        "ring-offset-color": [{ "ring-offset": P() }],
        "inset-ring-w": [{ "inset-ring": q() }],
        "inset-ring-color": [{ "inset-ring": P() }],
        "text-shadow": [{ "text-shadow": ["none", A, ol, rl] }],
        "text-shadow-color": [{ "text-shadow": P() }],
        opacity: [{ opacity: [ye, te, ee] }],
        "mix-blend": [
          { "mix-blend": [...pe(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": pe() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [ye] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": ce() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": ce() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": P() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": P() }],
        "mask-image-t-from-pos": [{ "mask-t-from": ce() }],
        "mask-image-t-to-pos": [{ "mask-t-to": ce() }],
        "mask-image-t-from-color": [{ "mask-t-from": P() }],
        "mask-image-t-to-color": [{ "mask-t-to": P() }],
        "mask-image-r-from-pos": [{ "mask-r-from": ce() }],
        "mask-image-r-to-pos": [{ "mask-r-to": ce() }],
        "mask-image-r-from-color": [{ "mask-r-from": P() }],
        "mask-image-r-to-color": [{ "mask-r-to": P() }],
        "mask-image-b-from-pos": [{ "mask-b-from": ce() }],
        "mask-image-b-to-pos": [{ "mask-b-to": ce() }],
        "mask-image-b-from-color": [{ "mask-b-from": P() }],
        "mask-image-b-to-color": [{ "mask-b-to": P() }],
        "mask-image-l-from-pos": [{ "mask-l-from": ce() }],
        "mask-image-l-to-pos": [{ "mask-l-to": ce() }],
        "mask-image-l-from-color": [{ "mask-l-from": P() }],
        "mask-image-l-to-color": [{ "mask-l-to": P() }],
        "mask-image-x-from-pos": [{ "mask-x-from": ce() }],
        "mask-image-x-to-pos": [{ "mask-x-to": ce() }],
        "mask-image-x-from-color": [{ "mask-x-from": P() }],
        "mask-image-x-to-color": [{ "mask-x-to": P() }],
        "mask-image-y-from-pos": [{ "mask-y-from": ce() }],
        "mask-image-y-to-pos": [{ "mask-y-to": ce() }],
        "mask-image-y-from-color": [{ "mask-y-from": P() }],
        "mask-image-y-to-color": [{ "mask-y-to": P() }],
        "mask-image-radial": [{ "mask-radial": [te, ee] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": ce() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": ce() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": P() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": P() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": U() }],
        "mask-image-conic-pos": [{ "mask-conic": [ye] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": ce() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": ce() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": P() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": P() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: ne() }],
        "mask-repeat": [{ mask: $() }],
        "mask-size": [{ mask: S() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", te, ee] }],
        filter: [{ filter: ["", "none", te, ee] }],
        blur: [{ blur: ie() }],
        brightness: [{ brightness: [ye, te, ee] }],
        contrast: [{ contrast: [ye, te, ee] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", F, ol, rl] }],
        "drop-shadow-color": [{ "drop-shadow": P() }],
        grayscale: [{ grayscale: ["", ye, te, ee] }],
        "hue-rotate": [{ "hue-rotate": [ye, te, ee] }],
        invert: [{ invert: ["", ye, te, ee] }],
        saturate: [{ saturate: [ye, te, ee] }],
        sepia: [{ sepia: ["", ye, te, ee] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", te, ee] }],
        "backdrop-blur": [{ "backdrop-blur": ie() }],
        "backdrop-brightness": [{ "backdrop-brightness": [ye, te, ee] }],
        "backdrop-contrast": [{ "backdrop-contrast": [ye, te, ee] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", ye, te, ee] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [ye, te, ee] }],
        "backdrop-invert": [{ "backdrop-invert": ["", ye, te, ee] }],
        "backdrop-opacity": [{ "backdrop-opacity": [ye, te, ee] }],
        "backdrop-saturate": [{ "backdrop-saturate": [ye, te, ee] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", ye, te, ee] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": Y() }],
        "border-spacing-x": [{ "border-spacing-x": Y() }],
        "border-spacing-y": [{ "border-spacing-y": Y() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              te,
              ee,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [ye, "initial", te, ee] }],
        ease: [{ ease: ["linear", "initial", D, te, ee] }],
        delay: [{ delay: [ye, te, ee] }],
        animate: [{ animate: ["none", G, te, ee] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [T, te, ee] }],
        "perspective-origin": [{ "perspective-origin": O() }],
        rotate: [{ rotate: we() }],
        "rotate-x": [{ "rotate-x": we() }],
        "rotate-y": [{ "rotate-y": we() }],
        "rotate-z": [{ "rotate-z": we() }],
        scale: [{ scale: ze() }],
        "scale-x": [{ "scale-x": ze() }],
        "scale-y": [{ "scale-y": ze() }],
        "scale-z": [{ "scale-z": ze() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: Nt() }],
        "skew-x": [{ "skew-x": Nt() }],
        "skew-y": [{ "skew-y": Nt() }],
        transform: [{ transform: [te, ee, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: O() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: ft() }],
        "translate-x": [{ "translate-x": ft() }],
        "translate-y": [{ "translate-y": ft() }],
        "translate-z": [{ "translate-z": ft() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: P() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: P() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              te,
              ee,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": Y() }],
        "scroll-mx": [{ "scroll-mx": Y() }],
        "scroll-my": [{ "scroll-my": Y() }],
        "scroll-ms": [{ "scroll-ms": Y() }],
        "scroll-me": [{ "scroll-me": Y() }],
        "scroll-mt": [{ "scroll-mt": Y() }],
        "scroll-mr": [{ "scroll-mr": Y() }],
        "scroll-mb": [{ "scroll-mb": Y() }],
        "scroll-ml": [{ "scroll-ml": Y() }],
        "scroll-p": [{ "scroll-p": Y() }],
        "scroll-px": [{ "scroll-px": Y() }],
        "scroll-py": [{ "scroll-py": Y() }],
        "scroll-ps": [{ "scroll-ps": Y() }],
        "scroll-pe": [{ "scroll-pe": Y() }],
        "scroll-pt": [{ "scroll-pt": Y() }],
        "scroll-pr": [{ "scroll-pr": Y() }],
        "scroll-pb": [{ "scroll-pb": Y() }],
        "scroll-pl": [{ "scroll-pl": Y() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          {
            "will-change": ["auto", "scroll", "contents", "transform", te, ee],
          },
        ],
        fill: [{ fill: ["none", ...P()] }],
        "stroke-w": [{ stroke: [ye, Io, sr, di] }],
        stroke: [{ stroke: ["none", ...P()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  Ig = mg(Og);
function Fi(...o) {
  return Ig(eg(o));
}
function zg({ ...o }) {
  return c.jsx(Y0, { "data-slot": "accordion", ...o });
}
function Dr({ className: o, ...l }) {
  return c.jsx(J0, {
    "data-slot": "accordion-item",
    className: Fi("border-b last:border-b-0", o),
    ...l,
  });
}
function Mr({ className: o, children: l, ...s }) {
  return c.jsx(Z0, {
    className: "flex",
    children: c.jsxs(K0, {
      "data-slot": "accordion-trigger",
      className: Fi(
        "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        o
      ),
      ...s,
      children: [
        l,
        c.jsx(Eh, {
          className:
            "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200",
        }),
      ],
    }),
  });
}
function Lr({ className: o, children: l, ...s }) {
  return c.jsx(X0, {
    "data-slot": "accordion-content",
    className:
      "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm",
    ...s,
    children: c.jsx("div", { className: Fi("pt-0 pb-4", o), children: l }),
  });
}
function Dg({ onNavigate: o, isLoggedIn: l }) {
  const s = [
      {
        id: 1,
        title: "Clean Code: A Handbook of Agile Software Craftsmanship",
        author: "Robert C. Martin",
        published_date: "2008",
        created_at: "2024-01-01T00:00:00Z",
        updated_at: "2024-01-01T00:00:00Z",
        bucket_url:
          "https://ptgmedia.pearsoncmg.com/images/9780132350884/samplepages/9780132350884.pdf",
        category_id: 1,
        availability: "both",
        physical_location: "Գրադարան, 2-րդ հարկ",
        copies_available: 3,
        total_copies: 5,
        cover_image:
          "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEBUSEhIVFRUVFRUVFRUVFRUWFRUVFRUWFhUVFxUYHSggGBolGxUVITEhJSkrLi4uFx8zODMuNygtLisBCgoKDg0OFxAQGi0dHR0tLS0tLS0tKy0tKy0tLS0tKysrLS0tLS0tLSstLS0tLS0tLS0tLS0tLS0tLS0tLSstLf/AABEIAQIAwwMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAAAQIDBAUGBwj/xABCEAACAgECAwQGBwUHBAMBAAABAgADEQQSBSExBhNBUQcUIlRhlBUycYGR1OMjQkRS8DNDU2KhscFkw9Hhg8TxJP/EABoBAAMBAQEBAAAAAAAAAAAAAAABAgMEBQb/xAArEQACAQMDAwIGAwEAAAAAAAAAAQIDERIEMUETIVGh0QUycYGRsVJTYRT/2gAMAwEAAhEDEQA/APEoQhNSQhCEACEIQAIQiRMAEsUuZAstUrKgKWxZTBky1yNBJa50xOeRIiyetYxDLmnQH4TppxuctWdkSaemaNdMSirE0tLRmehCCijx69bkrJREamddw/s1ZYMgSDifZ96uogqsG8b9znyqJZOLt5OPuplC6g+Am/qKMTO1I5coTgmjpoVnwY9qBevMypaZbuHORUaV7XWutSzuwVFHVmY4AE82oezR7lFhK9gluxCCQQQQSCCMEEHBBB6EHwldxOaSOqLKsI4rCZmtyvEM3PVeHe9az5Oj83D1Xh3vWs+To/NzG5Z0mv7H6R1U037CqgWcw4B7quw2PvZSqLv9tl3Ad5WAM7hG8S7Eafdcyalq1Uua6jUbGKDcVszW7HuDt2962BnrjlnnPVeHe86z5Kj83D1ThvvOs+So/NxAatvZrTV6mmsWvcrpqs5CVLbdp7LkrpRwzbd5rTl1xYuDlxiHhPAFt1F1d9fqxagtQjOQFua6uioMzZO3eWB3dBk+Eo+q8O951nydH5uHqvDvedZ8lR+bgM3+JdjdMQb6dSUowHUFQ7GsaM6gkEuPbLIV2HBG9fDG5+u7E6YD2NSy+2yKWVCX3VtZWzYsAVMJ9YA5Dg4nOeqcO951nyVH5uHqnDfedZ8lR+biA2uE9lqNRpqXLmglHZ2ZLLbbWDgfsaUJ7ysKwJ2jcuxs9QZYr7J0d0xGr9qveWxUzlv2WnsXCIzHu1NxBfHLxHlzw0vDvedZ8lR+bkyrw4fxGr+To/NzSLtyTIk41w4ae9qg+8AIQxXYTuUNzQklDz+qeYlasSyG4cP4jV/J0fm48X8P941fydH5ubxqxW7MHCXgiQS/pUkA1fD/APH1fylH5qT1cU0C/wB9q/lKfzU6aeppJ93+zkraerJdka2nE6nszpg9igzi6+0GgH95q/lafzU0+GduNBSwYNqzj/p6R/8AZnTPWUXFpS7/AEZ5c/h2ock8bq/le57/AKLTKqAAeErcZ0avWcjwnndHpw4eoANOrP8A8dI/70i13pr0FilRVq1z493Sf+9PEi2pXPopwTpuNuNjF41Ttdh5GYWoWSaztjoLCSW1Yz/01P5mULOP8PP95q/lafzU91a2jbvL0fsfO0vh2pjvH1XuU9SvOTcJ4w2mFpRE7yxNtd3S3TschrKnHNSUZ169Sp8MGKziPDz/AH+r+Up/NSE6nh/+Pq/lKPzU4qtelLn9nr0aFSO47tHxf1q4Wmquttih9g/tLOtlzk8yzMSeecDA59TjPNM2cP8AeNZ8nR+bjG+jz/E6z5Oj83Od1IcHUoS5Mgwmns4f7zrPk6PzcWTnErFmDCLDExLEhFxDEAEhCEACEIQAIQhAAhCEACEIQAIQhAAhCEACEXEMQASEIQAIQhAAhCEAHZhFAi4iAbCOxEfoYAehdgfRVdxCoam60afTnO1iu6ywDqygkBV6+0fLpjnLPbr0daHSaGzVaXiHfNWyKa81PuLuFxlCNhGSeYP1cfGdj6eL203DNLpKcpUzitgvIGuqv2Kzj93ODj/KJ4EyjB+yIZ6f6Xewuj4dp9NZphYGtdlfe5YYCBuQ8Oc8v5T6B9OHDm1KcM06HDXakVA4zt3qq7iPIZz900zwDS6G2jRU8EGqpcKL9W6VuV3Nt3MXUmwjmxAIAB5eQLgfNkBieqdoezun4b2hrRdGdVRdWba9KF3ncwsXaoJwQrpu55AUnynpOj7N18Q09tWu4PVoeQFTI9FjjIPtK1QBrZSAcHkc/aIXCx8xbYYntfoe7N6O/h2tGs09Vhrvsraw1q1iKtSbu7sxuXB3EYxzOes2uFaPhPG+GagabQppzVuStu6rSxH2B63DJ1B5ZBPPBz5wuFj562z0PsD6KbuIVDU3W+r6c52sV3WWAdWUEgKvX2j5dMc556fq5+E989O9zaXhml0lGUqZxWwXkDXVX7FZx+7nBx/lEbA4/tz6OtBpNDZqtLxDvmrZFNean3F3C4yhGwgEnmD9XHxnmJktNBZlVRlmIVR5sxwB+JnvXHE4Z2c02nRtEmquuyHd1TewQL3z7nU4GWXCDAPnyJhcDwECGZ7N6T+wOmd9DqdCq0rrb6dOyIuEzcN1dqoOS4VWyBy6fHO72q1fBeD9xw+zh6WragNjbEZ1rLFBa7kbnckNjBBG04xyiuFjhvTL2L0nDPVfVQ477v8Afvcv/Z91txnp9czzXM9+9OfCm1eq4VplODdbem7rtBOn3NjxwuT90124DpdJfToauBrfp3Crdq2StypJIBYupazBwScjGeXTELhY+aoETr/Sp2Zr4fxJ6auVTot1a5J2K5YFMnmQGRsfDE5CMBsI4iNjEEIQgBLDEBHRAJiIVjswgB73wfjfD+P8NTR6y0ValAucsqP3iAqLqi3JwwzlfDJHkZxfbz0Y0cO0Nl41wtsDIErKom4MwVsDcSxAOeXkZ5wR5wVB4ARWGe9+mDjiUfReorZXNGpFjKjKSVVVLL8MjI++dDxG67iK16jhfGVorKAOndU2jPXJD4at+eCp8h055+ZQgHQRNoPgDCwXPcuynFxT2htq12ur1TjTLTRqSKq1yWWx6cJ7KuSWwCc+zjxAnX9naPVtdqzqeJre957yqhnwKKQ7YwpYgfXVeQGdnjzx8v4HTl9kNg8h+ELBc9y9FGprTh/FFaxFJ1OpwCygn9kByyecq+gHUomh1gd1Ul1wGYAn9j8Z4uVHwgwHjj74WC41Fyo+z/ie+cH41oOPcNTRay0ValAvVlRzYgKi6otycMM5XnjcR5GeDmIQDHYD0rtj6OKuF6U6tNeLbq7KjVWVRN37RfDcSxHXljkDOz7S8M0naXS6e6jVpTZVu3qwDMgsC94jpuBBBQYPQ8/A5ngIQDoBAqD1EVgPaPSb2101D6DS6RhcNFfTdYUYMAKBsWncORYqXz5YH3bXbPs5w7i/ccS9fSuqtALG9kh6lYvsOWBqcFnHME88YyJ8+cukaQPhCwHvHpc7RV06rhGsrIsWqy52CkFtjCjcMZ5MV3Yz4zpeKG/X7NRwzjSU1FRuTuqbVz55bDI3gVPl4T5iCgeECo8hCwXOm9JF9zcRsS7VjWNUtda3qtahl2hyoWvkMO7jGSZyxEeRGxiGiIYpg0YDYQhACYTX7LmoalbL2UV0q9xDBW3vWpNSLWxAsJs2exkZAbwzMgRYhnWltENVrnJDUW6bvaVRqksVrrdNb3KZDhLUzYu3BICN9s1U4Zwu473uqQH1FQO/RbEVatAlq2YdQSQ+oyy1n2kYllK7T59iKBCwXO+4BpuGi/T3r3QIt05aq3VqqVIuq1C2X7nI7xglOnbu/HvSQpBGGtpOH3JS1r1Kw0+kVdupQG21dI26m5M//wA694lamwgYLHnz9nhQIuIWFc6+/hPDtjYsryUc2AapT6s40qPWtA3Z1Qa8uhwXwFxkfXK9odNoX4plLa2otfUuzC5VDWh7mWtiMimosKkVxyKPvznIXkNscFjxFkdVx1tNXoBTpjV3lt1bXKlwcIRRWwTvNxD1LYXwxJAO7mSCZe4jp+HW47p62Olrs04R7K9Mupao1d3cbA/tI27Uv3mU3Fa15ZGeICSfS32VNvqsethkbq3ZGAPUblIMMRZnoWp4fw2oWaR7kRRfsZS9fegV6mzapbkwyNoLMeQOeQnO8LNFXEHWrYKzUq73u0i9yzd0bLaXtstqcg7gE3s2x3GQQSObKknJySeZJ5kk8ySYmyPEMzueEaThtN1VptpfYUdbGuA720rabBZpyf2CIwQqSB0Xm24YgOn4bey2WslWatK7lNRuax7q2r1BYMxIsrvat2zglVcnkczjNkQrDEMzt9JwXhR+vfXgW1ruGoRWZVurotJzZyVlNlykJgLt9rqsxONabRDRJbRkXPglRYh7slrN9To1veYChMN3Y6ZLHcAMErE2xYjyOx4gaGtu3tpm0VddtmiqqtorYkYNKOqEXhypIYOMls+ODNLTVcN0gJWyl2dFpsxfuBT1rTix022swD1M5IJBK1nKqCwnne2NIisO52t/D+HAO5FIKtqiK11aMLNiXtQKzXaxFZ2VKQVViXG1mDYWavhPCm1AAsqWtXtVg2pzvQeplGVjYgDDv9QB7WCKTyZlIbgyI2FhncnhXCgwQOr7O5YsNVWDdv74WL7bogC7KmIDKfaIyNy4npr4f3umrZ6M0FCLltBrKnjFyNWUsyGAosNuWydoU/V6+fGJCwHT9oOE6WrSIVCpd3ehdcXix7e/0otv305zUqsU2kgZz459nlDJLLCxyxJOAMkknaqhVHPwCgADwAEbgYPPny5efnANxuIkWEYEojsRBHgQE2AEkRsAjlzx4Anl5Hw+6NxJMDly8Of2+cqxDY0LHqscFkipKSIchgSPFcnqr68pItUaRm5kKU8v+POL3UtrTnwjxTKxIzKXdRO6mj3EX1Q7d2DjOM45Z64z5x4h1DM2YjTXNE0SM0xYhmZ5rjSkvGmRtXFYtTKRSJWFz7QJGD0OOeDg5wehwfjiWXrkTpJaLUrlUiIRJisjxIaNFIjIjSJKy4OPEco0iIu47Sat6m3VnaSrLnAPssMEcx5SsZIRGkRDC9tzZwF6eyuQowAOQJPXGfvhGwjAnWOEaseogiJMcokqLEQSdEmiRjJi1pJ6646tP685applpGUpEaVSwlUsppiDgjGORlmuiaKJzyqFWuk9PPr8ZMmnl6vTy1XpvhNFAxdUzfV+Q5eHx58+v/H3SQh9nd7m2bt+3J27sYzjzx4zWTSxTpJWBPUOfbTSN9POgfRyvZpIsA6pgPp5Dbp8feOWMefj5Tbt08q20SHE1jVMayqQqi892cYONuM7seznPhnrNS2mU7apnKJ0RmZjpIWE0AMHOAftGR+Eq2LMmjeMisRGYkrCMMho1TI8RpEkY/6dPhzz/uT+MaRJNEN5eR/H/wBQhuMIDJBJqz/RkQEehjTMpFumvM1NPw5z0U/hKui1YGOU6fhnGlHIxOtjwbw0sJ7zKlPBbP5TLlXBrP5TOp4bxio8mE2adTURyK/fKjqYsJ/Dl5ZxNfCX/lMspw1h4GdgzHwQH/WIlv8AlE64uTPJrUqUXZt/g5qrQnylurRHynR18/3RLCVD+UTTNrg5+nTe0vQ55NF8JJ6h8J0iUD+WTDTrjpDqC6XhnI2aGVLtH8J21mkU/wD5KN/D184+ohdFnE3aSZ12mnc38Kz0mbqeCt5ROaKVCfCOKuolC6idhqeEN5TJ1PDWHgZDsawhNbo5a6qU7Em9qNIfLEy76plJHRFszGSQsJdtSVmX7uUyZumQERhkhEY0hm0SMiEWLEUPEepkax6mNGckWEaXKXmeks1N/wCpZi+2xsaXUY5ZP4zT0usYdCZztVkvUWx9KEt0Q6tSOzOq0/ErPBj+M1aOL2/A/bOQovmjp9RGtJTe119DOWtrLfuv97nXUcWf+US/RxbzX8CJyen1M0aNVK/5Zr5aj9GYPVRfzQX6Opo4op8G+7nL1PE08/xBnL1asfCWl1S+IH4ROhqFtNP6r2GtRT/jb7m+2uQ/vD/aQtqF81/ETEe5D4fhkStY6/H8TFhqVxF/kfUove/ob1jA9JWcnwzOfezH7x/HP+8rW6ph0sIjyrreCf3HFUL9ptfY6Q2v5Z+0RBSrda5yr8SsHSwyvZxq4f3kznKr/Xb7o76E6S3q3+qOo1XBaz4fjOd4h2fTPIfhKFvH7v8AE/0lDU8dtP78iMqt+8f0djnpWvm9GQa7goycH8Zg6zQFZe1PEmPjM7WahiASeRyRzHgSOY8OnjKeb4sQ5ae3bu/wZziRmSNI2iZlEa4wcHl0OD8Rkf6QjYsRQ5D5/wBeRj5EDHAwE0SqZKrSKkjcN2cZGcYzjxxnln7YoMpMyaLqt44wM4+A+EsVWzOV5NW8tMxlE16rcYl2q+YiWSzVbNlIwnTN+nUS9VqvjOcrvllNTNVM5pUjpK9ZJ11s5tdTiTLqpeSM+m0dD65I31kxRquXX7v6/rlGNqfjDJDwZqWaqVbNTM+zUyvZqJLmUqRcs1MpW6iV3ulay6ZORvCmSW3ypZZG2PK9jyHI6YxFss8JWcxzPI7Ovn/XxmbZskMJjNuc/DrFJjGmbNYobCJCIoAZJ5fH/wA4/wCJCI6AEgMfmRCOBgS0SoY9WkIigxpkOJbSyWarRg8vs+HxmerRweWpGbgaS2yVL5lrZHraZopGbpmsuokg1MyBbHd/HmS6Rr+sRG1EyhfFF0HMapGi18he6UjdGm2TkPplt7ifHp0H2yB7eUrtZGNZE5FqBI7yFmjS8YWkZGiiPJk6aJ2QsFJA64Eqh/6wJ1nA+1vcaWyjYrbxzJA8eUW4SvG1kci8Y5/r/wASW60Ek4xnpgDrnx+7MrkyTVA3Xy+EIm6ELjBmycn/AGA6cvCEbHQEOixoiwAdFzEElSxduCoJ58+eYDSuCuMHlk8sHPTz5eOYm6RxYybIk3SU3ZULhRgnmPrHOOROegxy+0yvjlnPj08YmY7sWKJy0N8hzDdC4Yk++G+Qbou6Fx4kxeIbJDuiZiuPFEpeILCM4JGRg48R5GRkwzAErC5iZiZgYhhmIWiGD/D4f7QAQmNJixDABIQhABI4GNhGIfHCMBiiIB4MWNgDAB0ImYuYAEIQgAQhCABCEIAEIZhmABCJmW7+G3JUlzVkV2Y2NyOc7sZAOVzsfGQM7TjpACrEJkup0z1lQ6kbkWxehyjqHVuX+Ug/Dxja6HbbtRjvbYmFJ3vy9hcD2m9peQ5+0POAyONMvng9/fjTivdaQSERkcnAZjzViMgK3LOeUrarR2VhDYhUOi2IT+9WxIVvgCVPXygBBGyzbo7FUOyMFJAGRgncCy4B5kEA88YlaMAhCEBBCbv0hw73C/539CSVajQsCV4bqWA6ldYSB9pGn5QB2Rz0UGbn0hw73C/539CH0hw73C/539CAzFBi5mz9I8O9wv8Anf0IfSPDvcL/AJ79CLuBjwmx9I8O9wv+e/Qh9I8O9xv+e/Qh3Ax8wmx9I8O9xv8Anv0IfSPDvcL/AJ79CAGPDM2V1/Dz/A3/AD36ElGp4f7jd89+hGotibSMGE6AXaD3G7579CSj1Dx0V3zv6EtU5vglzijmoTpR9H+5XfO/oR4r4f7nd87+hGqM3wS6sFyctmdTw/to1dCUGo7UrSsPXb3Vo2m0l1sVCQx3qOe7ChwP7QyVNPw4/wAJd85+jJV0fDvdb/m/0ZS0tV8eqIepprn0ZMvpJsDFhSVLKg9m1StRTGDp0sqZag2PaBDbhjpjMy9T20tc0NtOdPdXcimwmo7KaaihrwP8HIII294455yL76Dho/hbvm/0ZC2n4cP4S75z9GD0lVceqBaqk9n6MyOH8Xr016X6al0ZBdjvLls52UmtDyqX6pZm6HPIcsZnQ6f0i7GyNGuB3Sqotworp1D3U14KH6gZVBGD7OTnkBRavh/ud3zn6EjI4f7ld87+hJdCa3Roq0HyWqPSHctYXY5sCVKbTe24mpgSR7ORuAwRk8yx8cTktbf3lr2BQu92faOi7mJ2j7M4m+X4f7jb89+hGG/h/uN3z36EnpyXBWSZzkJ0PrfD/cbvnv0IkVn4HdHOGe59ladOmmKlaUWruubruNiuXLnoWBCqMbMHJyTPDZraXtJqa6u6SzC8gOQJAHQfHGTjOceE2pTUb35OTVUZ1Mcbdr9n/vsP7Yisa23uhhc9D1yRnnjxxjPxzMaKzEnJOSTkk8ySepJiTNu7bOmnHGKj4CEIRFBCEIAEIQiAWs85dqUmU1wOZ/CTi/MuDtuTJXLgfHSODSsrSRWm6kZWNDhiK91Vbnar21ozZA2qzhWbJ5DAJOT5Tf03Z6twjDVIosYhRjecbC455Vm+qU+op3+zjxnJgx4Md3wybLlHW6fs4jBSNZSdy7uXVeQb2wzAqMNXz5nLgY5HD6uB1EqvrHN1ZlbFYXGdPtJXfnAFtu45GDU2Adp3cnuEcCJonL+Rm4x8HU6bgQe5qmvVcKhWzAC5s9tQQxBP7LLEDmOY545tHZ1CCRq09lGYjYSchioVQrEtzViTjkNpxzOOasfJJJyTzJPMknmST4yNmEJSl5FGEVwb+o4Oq1WkPuetrFBDVhSa3RQhTmSzIbLBhsAVkYJBxNT2YW04S7aAqEMSj97uUEsigqUGdwCksco2SuJyxaML45jkfMcj5dZnJvyaxS8HXX9kadpK61AVIVsgPkkLlgFI2AEsOZIyVGfGchxKnu7bK9wfY7KHXo20kBhzPI9esruRImaZNtcmqVxC0JGWiSLmlhIQhJAIQhAAhCEACEIQAIkWEQCRR1iwiQFhJMIQnREyluSLHiLCWiWEURYSjMe0jhCNgMaRRYSGaLYr2SB4QmEjWJGYsITMo//Z",
      },
      {
        id: 2,
        title: "The Pragmatic Programmer: Your Journey to Mastery",
        author: "Andrew Hunt, David Thomas",
        published_date: "1999 (updated 2019)",
        created_at: "2024-01-01T00:00:00Z",
        updated_at: "2024-01-01T00:00:00Z",
        bucket_url:
          "https://cdn.ttgtmedia.com/rms/pdf/pragmatic_programmer_ch4.pdf",
        category_id: 1,
        availability: "pdf",
        physical_location: void 0,
        copies_available: 0,
        total_copies: 0,
        cover_image:
          "https://m.media-amazon.com/images/I/71f1jieYHNL._AC_UF1000,1000_QL80_.jpg",
      },
      {
        id: 3,
        title: "Design Patterns: Elements of Reusable Object-Oriented Software",
        author: "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides",
        published_date: "1994",
        created_at: "2024-01-01T00:00:00Z",
        updated_at: "2024-01-01T00:00:00Z",
        bucket_url:
          "https://www.grch.com.ar/docs/unlu.poo/Gamma-DesignPatternsIntro.pdf",
        category_id: 2,
        availability: "both",
        physical_location: "Գրադարան, 1-ին հարկ, Կրթության բաժին",
        copies_available: 2,
        total_copies: 3,
        cover_image:
          "https://m.media-amazon.com/images/I/81IGFC6oFmL._AC_UF1000,1000_QL80_.jpg",
      },
      {
        id: 4,
        title: "Introduction to Algorithms",
        author:
          "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
        published_date: "1858-01-01",
        created_at: "2024-01-01T00:00:00Z",
        updated_at: "2024-01-01T00:00:00Z",
        bucket_url:
          "https://www.cs.mcgill.ca/~akroit/math/compsci/Cormen%20Introduction%20to%20Algorithms.pdf",
        category_id: 3,
        availability: "physical",
        physical_location: "Գրադարան, 2-րդ հարկ, Գրականության բաժին",
        copies_available: 1,
        total_copies: 2,
        cover_image:
          "https://m.media-amazon.com/images/I/61Mw06x2XcL._AC_UF1000,1000_QL80_.jpg",
      },
    ],
    u = [
      {
        icon: ff,
        label: "Ընթերցողներ",
        value: "5,000+",
        color: "from-orange-500 to-amber-500",
      },
      {
        icon: pn,
        label: "Գրքեր",
        value: "25,000+",
        color: "from-amber-500 to-yellow-500",
      },
      {
        icon: uf,
        label: "Բաց օրեր",
        value: "7/7",
        color: "from-yellow-500 to-orange-500",
      },
      {
        icon: cf,
        label: "Վարկանիշ",
        value: "4.9/5",
        color: "from-orange-600 to-amber-600",
      },
    ];
  return c.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12",
    children: [
      c.jsxs("div", {
        className:
          "relative overflow-hidden bg-white rounded-3xl shadow-2xl mb-20 h-[350px] md:h-[400px]",
        children: [
          c.jsxs("div", {
            className: "absolute inset-0",
            children: [
              c.jsx(dl, {
                src: "https://images.unsplash.com/photo-1593135396867-b066b5e3a80f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBsaWJyYXJ5JTIwd2FybXxlbnwxfHx8fDE3NjI0MTI4NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
                alt: "Library Background",
                className: "w-full h-full object-cover hero-bg-animate",
              }),
              c.jsx("div", {
                className:
                  "absolute inset-0 bg-gradient-to-r from-orange-900/60 via-amber-900/50 to-orange-800/60",
              }),
            ],
          }),
          c.jsx("div", {
            className:
              "relative z-10 h-full flex items-center justify-center px-8 md:px-12",
            children: c.jsxs("div", {
              className:
                "flex flex-col items-center text-center max-w-3xl mx-auto",
              children: [
                c.jsx("h1", {
                  className:
                    "text-4xl md:text-6xl mb-4 bg-gradient-to-r from-orange-300 via-amber-200 to-yellow-300 bg-clip-text text-transparent leading-tight drop-shadow-2xl",
                  children: "Bookvana",
                }),
                c.jsx("p", {
                  className:
                    "text-lg md:text-2xl text-orange-100 mb-3 leading-relaxed drop-shadow-lg",
                  children: "Գրադարանային համակարգ",
                }),
                c.jsx("div", {
                  className:
                    "w-20 h-1 bg-gradient-to-r from-orange-400 to-amber-400 mb-5 rounded-full",
                }),
                c.jsx("p", {
                  className:
                    "text-base md:text-lg text-orange-50 mb-6 max-w-2xl leading-relaxed drop-shadow-lg",
                  children:
                    "Գիտելիքը արևի պես է՝ տարածիր այն։ Բարի գալուստ գիտելիքի և մշակույթի աշխարհ։",
                }),
                c.jsx("button", {
                  onClick: () => o("catalog"),
                  className:
                    "px-8 py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white rounded-full hover:shadow-2xl transition-all hover:scale-105 hover:from-orange-500 hover:to-amber-400",
                  children: "Եկեք բացահայտենք",
                }),
              ],
            }),
          }),
        ],
      }),
      c.jsx("div", {
        className: "mb-20",
        children: c.jsx("div", {
          className:
            "bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 rounded-3xl shadow-2xl py-16 px-8",
          children: c.jsx("div", {
            className: "max-w-7xl mx-auto",
            children: c.jsx("div", {
              className: "grid grid-cols-2 lg:grid-cols-4 gap-8",
              children: u.map((d, f) =>
                c.jsxs(
                  "div",
                  {
                    className: "text-center text-white",
                    children: [
                      c.jsx("div", {
                        className:
                          "w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 shadow-lg",
                        children: c.jsx(d.icon, {
                          className: "w-8 h-8 text-white",
                        }),
                      }),
                      c.jsx("div", {
                        className: "text-4xl mb-2",
                        children: d.value,
                      }),
                      c.jsx("div", {
                        className: "text-base text-orange-100",
                        children: d.label,
                      }),
                    ],
                  },
                  f
                )
              ),
            }),
          }),
        }),
      }),
      c.jsxs("div", {
        className: "mb-20",
        children: [
          c.jsxs("div", {
            className: "text-center mb-12",
            children: [
              c.jsx("h2", {
                className: "text-3xl mb-3 text-gray-800",
                children: "Առաջարկվող գրքեր",
              }),
              c.jsx("div", {
                className:
                  "w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-4 rounded-full",
              }),
              c.jsx("p", {
                className: "text-gray-600",
                children: "Բացահայտեք մեր ամենաընթերցված գրքերը",
              }),
            ],
          }),
          c.jsx("div", {
            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8",
            children: s.map((d, f) =>
              c.jsxs(
                "div",
                {
                  className:
                    "group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden hover:-translate-y-2",
                  children: [
                    c.jsxs("div", {
                      className:
                        "aspect-[3/4] bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-100 flex items-center justify-center relative overflow-hidden",
                      children: [
                        c.jsx(dl, {
                          src: d.cover_image,
                          alt: d.title,
                          className:
                            "w-full h-full object-cover transition-transform group-hover:scale-105",
                        }),
                        c.jsx("div", {
                          className:
                            "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity",
                        }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "p-6",
                      children: [
                        c.jsx("h3", {
                          className:
                            "text-base mb-2 text-gray-800 line-clamp-2",
                          children: d.title,
                        }),
                        c.jsx("p", {
                          className: "text-sm text-gray-600 mb-3",
                          children: d.author,
                        }),
                        c.jsx(pf, { rating: d.rating, size: "sm" }),
                      ],
                    }),
                  ],
                },
                f
              )
            ),
          }),
          c.jsx("div", {
            className: "text-center mt-10",
            children: c.jsxs("button", {
              onClick: () => o("catalog"),
              className:
                "px-8 py-3 rounded-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 transition-all flex items-center gap-2 mx-auto shadow-md hover:shadow-lg",
              children: [
                "Տեսնել ամբողջ հավաքածուն",
                c.jsx(r0, { className: "w-5 h-5" }),
              ],
            }),
          }),
        ],
      }),
      c.jsx("div", {
        className: "mb-20",
        children: c.jsx("div", {
          className: "bg-white rounded-3xl shadow-xl p-12 md:p-16",
          children: c.jsxs("div", {
            className: "max-w-4xl mx-auto",
            children: [
              c.jsxs("div", {
                className: "text-center mb-10",
                children: [
                  c.jsx("h2", {
                    className: "text-3xl mb-4 text-gray-800",
                    children: "Մեր պատմությունը",
                  }),
                  c.jsx("div", {
                    className:
                      "w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full",
                  }),
                ],
              }),
              c.jsxs("div", {
                className: "space-y-6 text-lg text-gray-700 leading-relaxed",
                children: [
                  c.jsx("p", {
                    children:
                      "Bookvana-ն հիմնադրվել է 2024 թվականին՝ նպատակ ունենալով ժամանակակից և հարմար գրադարանային համակարգ ստեղծել հայ ուսանողների և գիտելիքասերների համար։",
                  }),
                  c.jsx("p", {
                    children:
                      "Մեր առաքելությունն է դարձնել գիտելիքը հասանելի բոլորի համար՝ օգտագործելով ժամանակակից տեխնոլոգիաներ։ Ինչպե՞ս արևը լուսավորում է աշխարհը, այնպե՞ս էլ գիտելիքը պետք է լուսավորի մարդկության ճանապարհը։",
                  }),
                  c.jsx("p", {
                    children:
                      "Այսօր մենք հպարտ ենք սպասարկել 5000+ ընթերցողների և առաջարկել 50+ գրքերի հարուստ հավաքածու՝ անգլերեն և ռուսերեն լեզուներով։",
                  }),
                ],
              }),
              c.jsx("div", {
                className: "text-center mt-10",
                children: c.jsx("button", {
                  onClick: () => o("about"),
                  className:
                    "px-10 py-4 rounded-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 transition-all text-lg shadow-md hover:shadow-lg",
                  children: "Իմանալ ավելին",
                }),
              }),
            ],
          }),
        }),
      }),
      c.jsxs("div", {
        children: [
          c.jsxs("div", {
            className: "text-center mb-12",
            children: [
              c.jsx("h2", {
                className: "text-3xl mb-4 text-gray-800",
                children: "Հաճախ տրվող հարցեր",
              }),
              c.jsx("div", {
                className:
                  "w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full",
              }),
            ],
          }),
          c.jsx("div", {
            className:
              "max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden",
            children: c.jsxs(zg, {
              type: "single",
              collapsible: !0,
              className: "w-full",
              children: [
                c.jsxs(Dr, {
                  value: "item-1",
                  className: "border-b border-gray-200 px-8",
                  children: [
                    c.jsx(Mr, {
                      className: "text-left hover:text-orange-600 py-6 text-lg",
                      children: "Ինչպե՞ս կարող եմ վերցնել գիրք։",
                    }),
                    c.jsx(Lr, {
                      className: "text-gray-600 text-base pb-6",
                      children:
                        "Զննեք «Գրքերի ցանկ» բաժինը, ընտրեք ձեզ հետաքրքրող գիրքը և ավելացրեք զամբյուղում։ Այնուհետև մուտք գործեք և ամրագրեք ձեր գրքերը։",
                    }),
                  ],
                }),
                c.jsxs(Dr, {
                  value: "item-2",
                  className: "border-b border-gray-200 px-8",
                  children: [
                    c.jsx(Mr, {
                      className: "text-left hover:text-orange-600 py-6 text-lg",
                      children: "Որքա՞ն ժամանակով կարող եմ պահել գիրքը։",
                    }),
                    c.jsx(Lr, {
                      className: "text-gray-600 text-base pb-6",
                      children:
                        "Յուրաքանչյուր գիրք տրվում է 14 օրով։ Դուք կարող եք երկարացնել ժամկետը լրացուցիչ 14 օրով՝ սեղմելով «Երկարացնել ժամկետը» կոճակը ձեր պահած գրքերի էջում։",
                    }),
                  ],
                }),
                c.jsxs(Dr, {
                  value: "item-3",
                  className: "border-b border-gray-200 px-8",
                  children: [
                    c.jsx(Mr, {
                      className: "text-left hover:text-orange-600 py-6 text-lg",
                      children: "Քանի՞ գիրք կարող եմ վերցնել միաժամանակ։",
                    }),
                    c.jsx(Lr, {
                      className: "text-gray-600 text-base pb-6",
                      children:
                        "Դուք կարող եք միաժամանակ վերցնել անսահմանափակ քանակությամբ գրքեր։ Միակ պայմանը այն է, որ յուրաքանչյուր գիրք պետք է վերադարձնել ժամկետում։",
                    }),
                  ],
                }),
                c.jsxs(Dr, {
                  value: "item-4",
                  className: "border-b border-gray-200 px-8",
                  children: [
                    c.jsx(Mr, {
                      className: "text-left hover:text-orange-600 py-6 text-lg",
                      children:
                        "Ի՞նչ է տեղի ունենում, եթե ուշանամ վերադարձնել։",
                    }),
                    c.jsx(Lr, {
                      className: "text-gray-600 text-base pb-6",
                      children:
                        "Եթե գիրքը ժամանակին չվերադարձնեք, համակարգը կկատարի ավտոմատ նշում։ Խնդրում ենք հետևել վերադարձի ժամկետներին, որպե՞սզի այլ ընթերցողներ նույնպե՞ս կարողանան օգտվել գրքերից։",
                    }),
                  ],
                }),
                c.jsxs(Dr, {
                  value: "item-5",
                  className: "border-b border-gray-200 px-8",
                  children: [
                    c.jsx(Mr, {
                      className: "text-left hover:text-orange-600 py-6 text-lg",
                      children:
                        "Ի՞նչ տարբերություն կա PDF-ի և ֆիզիկական գրքի միջև։",
                    }),
                    c.jsx(Lr, {
                      className: "text-gray-600 text-base pb-6",
                      children:
                        "PDF-ը կարող եք անմիջապե՞ս ներբեռնել և կարդալ առցանց կամ ցանցից դուրս։ Ֆիզիկական գիրքը պետք է վերցնեք մեր գրադարանից նշված տեղից և վերադարձնեք ժամկետի ավարտին։",
                    }),
                  ],
                }),
                c.jsxs(Dr, {
                  value: "item-6",
                  className: "px-8",
                  children: [
                    c.jsx(Mr, {
                      className: "text-left hover:text-orange-600 py-6 text-lg",
                      children: "Որտեղի՞ց վերցնել ֆիզիկական գիրքը։",
                    }),
                    c.jsx(Lr, {
                      className: "text-gray-600 text-base pb-6",
                      children:
                        "Երբ ամրագրեք ֆիզիկական գիրք, համակարգը կկատարի ամրագրում և ձեզ կտրամադրի ճշգրիտ տեղորոշումը (հարկ և բաժին)։ Այցելեք գրադարան և վերցրեք ձեր գիրքը։",
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function Mg(o) {
  if (typeof document > "u") return;
  let l = document.head || document.getElementsByTagName("head")[0],
    s = document.createElement("style");
  (s.type = "text/css"),
    l.appendChild(s),
    s.styleSheet
      ? (s.styleSheet.cssText = o)
      : s.appendChild(document.createTextNode(o));
}
const Lg = (o) => {
    switch (o) {
      case "success":
        return Ug;
      case "info":
        return Vg;
      case "warning":
        return Hg;
      case "error":
        return Wg;
      default:
        return null;
    }
  },
  Fg = Array(12).fill(0),
  Bg = ({ visible: o, className: l }) =>
    L.createElement(
      "div",
      {
        className: ["sonner-loading-wrapper", l].filter(Boolean).join(" "),
        "data-visible": o,
      },
      L.createElement(
        "div",
        { className: "sonner-spinner" },
        Fg.map((s, u) =>
          L.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${u}`,
          })
        )
      )
    ),
  Ug = L.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    L.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    })
  ),
  Hg = L.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    L.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    })
  ),
  Vg = L.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    L.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    })
  ),
  Wg = L.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    L.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    })
  ),
  $g = L.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    L.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    L.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
  ),
  Qg = () => {
    const [o, l] = L.useState(document.hidden);
    return (
      L.useEffect(() => {
        const s = () => {
          l(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", s),
          () => window.removeEventListener("visibilitychange", s)
        );
      }, []),
      o
    );
  };
let wi = 1;
class qg {
  constructor() {
    (this.subscribe = (l) => (
      this.subscribers.push(l),
      () => {
        const s = this.subscribers.indexOf(l);
        this.subscribers.splice(s, 1);
      }
    )),
      (this.publish = (l) => {
        this.subscribers.forEach((s) => s(l));
      }),
      (this.addToast = (l) => {
        this.publish(l), (this.toasts = [...this.toasts, l]);
      }),
      (this.create = (l) => {
        var s;
        const { message: u, ...d } = l,
          f =
            typeof l?.id == "number" ||
            ((s = l.id) == null ? void 0 : s.length) > 0
              ? l.id
              : wi++,
          m = this.toasts.find((v) => v.id === f),
          g = l.dismissible === void 0 ? !0 : l.dismissible;
        return (
          this.dismissedToasts.has(f) && this.dismissedToasts.delete(f),
          m
            ? (this.toasts = this.toasts.map((v) =>
                v.id === f
                  ? (this.publish({ ...v, ...l, id: f, title: u }),
                    { ...v, ...l, id: f, dismissible: g, title: u })
                  : v
              ))
            : this.addToast({ title: u, ...d, dismissible: g, id: f }),
          f
        );
      }),
      (this.dismiss = (l) => (
        l
          ? (this.dismissedToasts.add(l),
            requestAnimationFrame(() =>
              this.subscribers.forEach((s) => s({ id: l, dismiss: !0 }))
            ))
          : this.toasts.forEach((s) => {
              this.subscribers.forEach((u) => u({ id: s.id, dismiss: !0 }));
            }),
        l
      )),
      (this.message = (l, s) => this.create({ ...s, message: l })),
      (this.error = (l, s) => this.create({ ...s, message: l, type: "error" })),
      (this.success = (l, s) =>
        this.create({ ...s, type: "success", message: l })),
      (this.info = (l, s) => this.create({ ...s, type: "info", message: l })),
      (this.warning = (l, s) =>
        this.create({ ...s, type: "warning", message: l })),
      (this.loading = (l, s) =>
        this.create({ ...s, type: "loading", message: l })),
      (this.promise = (l, s) => {
        if (!s) return;
        let u;
        s.loading !== void 0 &&
          (u = this.create({
            ...s,
            promise: l,
            type: "loading",
            message: s.loading,
            description:
              typeof s.description != "function" ? s.description : void 0,
          }));
        const d = Promise.resolve(l instanceof Function ? l() : l);
        let f = u !== void 0,
          m;
        const g = d
            .then(async (y) => {
              if (((m = ["resolve", y]), L.isValidElement(y)))
                (f = !1), this.create({ id: u, type: "default", message: y });
              else if (Yg(y) && !y.ok) {
                f = !1;
                const h =
                    typeof s.error == "function"
                      ? await s.error(`HTTP error! status: ${y.status}`)
                      : s.error,
                  A =
                    typeof s.description == "function"
                      ? await s.description(`HTTP error! status: ${y.status}`)
                      : s.description,
                  j =
                    typeof h == "object" && !L.isValidElement(h)
                      ? h
                      : { message: h };
                this.create({ id: u, type: "error", description: A, ...j });
              } else if (y instanceof Error) {
                f = !1;
                const h =
                    typeof s.error == "function" ? await s.error(y) : s.error,
                  A =
                    typeof s.description == "function"
                      ? await s.description(y)
                      : s.description,
                  j =
                    typeof h == "object" && !L.isValidElement(h)
                      ? h
                      : { message: h };
                this.create({ id: u, type: "error", description: A, ...j });
              } else if (s.success !== void 0) {
                f = !1;
                const h =
                    typeof s.success == "function"
                      ? await s.success(y)
                      : s.success,
                  A =
                    typeof s.description == "function"
                      ? await s.description(y)
                      : s.description,
                  j =
                    typeof h == "object" && !L.isValidElement(h)
                      ? h
                      : { message: h };
                this.create({ id: u, type: "success", description: A, ...j });
              }
            })
            .catch(async (y) => {
              if (((m = ["reject", y]), s.error !== void 0)) {
                f = !1;
                const w =
                    typeof s.error == "function" ? await s.error(y) : s.error,
                  h =
                    typeof s.description == "function"
                      ? await s.description(y)
                      : s.description,
                  F =
                    typeof w == "object" && !L.isValidElement(w)
                      ? w
                      : { message: w };
                this.create({ id: u, type: "error", description: h, ...F });
              }
            })
            .finally(() => {
              f && (this.dismiss(u), (u = void 0)),
                s.finally == null || s.finally.call(s);
            }),
          v = () =>
            new Promise((y, w) =>
              g.then(() => (m[0] === "reject" ? w(m[1]) : y(m[1]))).catch(w)
            );
        return typeof u != "string" && typeof u != "number"
          ? { unwrap: v }
          : Object.assign(u, { unwrap: v });
      }),
      (this.custom = (l, s) => {
        const u = s?.id || wi++;
        return this.create({ jsx: l(u), id: u, ...s }), u;
      }),
      (this.getActiveToasts = () =>
        this.toasts.filter((l) => !this.dismissedToasts.has(l.id))),
      (this.subscribers = []),
      (this.toasts = []),
      (this.dismissedToasts = new Set());
  }
}
const vt = new qg(),
  Gg = (o, l) => {
    const s = l?.id || wi++;
    return vt.addToast({ title: o, ...l, id: s }), s;
  },
  Yg = (o) =>
    o &&
    typeof o == "object" &&
    "ok" in o &&
    typeof o.ok == "boolean" &&
    "status" in o &&
    typeof o.status == "number",
  Jg = Gg,
  Zg = () => vt.toasts,
  Kg = () => vt.getActiveToasts(),
  ve = Object.assign(
    Jg,
    {
      success: vt.success,
      info: vt.info,
      warning: vt.warning,
      error: vt.error,
      custom: vt.custom,
      message: vt.message,
      promise: vt.promise,
      dismiss: vt.dismiss,
      loading: vt.loading,
    },
    { getHistory: Zg, getToasts: Kg }
  );
Mg(
  "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}"
);
function sl(o) {
  return o.label !== void 0;
}
const Xg = 3,
  ey = "24px",
  ty = "16px",
  Bd = 4e3,
  ny = 356,
  ry = 14,
  oy = 45,
  sy = 200;
function Kt(...o) {
  return o.filter(Boolean).join(" ");
}
function ly(o) {
  const [l, s] = o.split("-"),
    u = [];
  return l && u.push(l), s && u.push(s), u;
}
const ay = (o) => {
  var l, s, u, d, f, m, g, v, y;
  const {
      invert: w,
      toast: h,
      unstyled: A,
      interacting: F,
      setHeights: j,
      visibleToasts: T,
      heights: R,
      index: D,
      toasts: G,
      expanded: J,
      removeToast: U,
      defaultRichColors: O,
      closeButton: Q,
      style: le,
      cancelButtonStyle: Y,
      actionButtonStyle: _e,
      className: He = "",
      descriptionClassName: Xe = "",
      duration: Re,
      position: be,
      gap: Ce,
      expandByDefault: Ae,
      classNames: oe,
      icons: fe,
      closeButtonAriaLabel: P = "Close toast",
    } = o,
    [ne, $] = L.useState(null),
    [S, I] = L.useState(null),
    [V, q] = L.useState(!1),
    [re, pe] = L.useState(!1),
    [ce, ie] = L.useState(!1),
    [we, ze] = L.useState(!1),
    [Nt, ft] = L.useState(!1),
    [ur, Un] = L.useState(0),
    [Wo, $r] = L.useState(0),
    en = L.useRef(h.duration || Re || Bd),
    Qr = L.useRef(null),
    St = L.useRef(null),
    Hn = D === 0,
    mn = D + 1 <= T,
    et = h.type,
    tn = h.dismissible !== !1,
    $o = h.className || "",
    Qo = h.descriptionClassName || "",
    Vn = L.useMemo(
      () => R.findIndex((he) => he.toastId === h.id) || 0,
      [R, h.id]
    ),
    qr = L.useMemo(() => {
      var he;
      return (he = h.closeButton) != null ? he : Q;
    }, [h.closeButton, Q]),
    Wn = L.useMemo(() => h.duration || Re || Bd, [h.duration, Re]),
    dr = L.useRef(0),
    Rt = L.useRef(0),
    hn = L.useRef(0),
    gn = L.useRef(null),
    [qo, Go] = be.split("-"),
    Yo = L.useMemo(
      () => R.reduce((he, Fe, $e) => ($e >= Vn ? he : he + Fe.height), 0),
      [R, Vn]
    ),
    fr = Qg(),
    Gr = h.invert || w,
    $n = et === "loading";
  (Rt.current = L.useMemo(() => Vn * Ce + Yo, [Vn, Yo])),
    L.useEffect(() => {
      en.current = Wn;
    }, [Wn]),
    L.useEffect(() => {
      q(!0);
    }, []),
    L.useEffect(() => {
      const he = St.current;
      if (he) {
        const Fe = he.getBoundingClientRect().height;
        return (
          $r(Fe),
          j(($e) => [
            { toastId: h.id, height: Fe, position: h.position },
            ...$e,
          ]),
          () => j(($e) => $e.filter((ot) => ot.toastId !== h.id))
        );
      }
    }, [j, h.id]),
    L.useLayoutEffect(() => {
      if (!V) return;
      const he = St.current,
        Fe = he.style.height;
      he.style.height = "auto";
      const $e = he.getBoundingClientRect().height;
      (he.style.height = Fe),
        $r($e),
        j((ot) =>
          ot.find((Ve) => Ve.toastId === h.id)
            ? ot.map((Ve) => (Ve.toastId === h.id ? { ...Ve, height: $e } : Ve))
            : [{ toastId: h.id, height: $e, position: h.position }, ...ot]
        );
    }, [V, h.title, h.description, j, h.id, h.jsx, h.action, h.cancel]);
  const At = L.useCallback(() => {
    pe(!0),
      Un(Rt.current),
      j((he) => he.filter((Fe) => Fe.toastId !== h.id)),
      setTimeout(() => {
        U(h);
      }, sy);
  }, [h, U, j, Rt]);
  L.useEffect(() => {
    if (
      (h.promise && et === "loading") ||
      h.duration === 1 / 0 ||
      h.type === "loading"
    )
      return;
    let he;
    return (
      J || F || fr
        ? (() => {
            if (hn.current < dr.current) {
              const ot = new Date().getTime() - dr.current;
              en.current = en.current - ot;
            }
            hn.current = new Date().getTime();
          })()
        : (() => {
            en.current !== 1 / 0 &&
              ((dr.current = new Date().getTime()),
              (he = setTimeout(() => {
                h.onAutoClose == null || h.onAutoClose.call(h, h), At();
              }, en.current)));
          })(),
      () => clearTimeout(he)
    );
  }, [J, F, h, et, fr, At]),
    L.useEffect(() => {
      h.delete && (At(), h.onDismiss == null || h.onDismiss.call(h, h));
    }, [At, h.delete]);
  function Yr() {
    var he;
    if (fe?.loading) {
      var Fe;
      return L.createElement(
        "div",
        {
          className: Kt(
            oe?.loader,
            h == null || (Fe = h.classNames) == null ? void 0 : Fe.loader,
            "sonner-loader"
          ),
          "data-visible": et === "loading",
        },
        fe.loading
      );
    }
    return L.createElement(Bg, {
      className: Kt(
        oe?.loader,
        h == null || (he = h.classNames) == null ? void 0 : he.loader
      ),
      visible: et === "loading",
    });
  }
  const yn = h.icon || fe?.[et] || Lg(et);
  var nn, Jr;
  return L.createElement(
    "li",
    {
      tabIndex: 0,
      ref: St,
      className: Kt(
        He,
        $o,
        oe?.toast,
        h == null || (l = h.classNames) == null ? void 0 : l.toast,
        oe?.default,
        oe?.[et],
        h == null || (s = h.classNames) == null ? void 0 : s[et]
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (nn = h.richColors) != null ? nn : O,
      "data-styled": !(h.jsx || h.unstyled || A),
      "data-mounted": V,
      "data-promise": !!h.promise,
      "data-swiped": Nt,
      "data-removed": re,
      "data-visible": mn,
      "data-y-position": qo,
      "data-x-position": Go,
      "data-index": D,
      "data-front": Hn,
      "data-swiping": ce,
      "data-dismissible": tn,
      "data-type": et,
      "data-invert": Gr,
      "data-swipe-out": we,
      "data-swipe-direction": S,
      "data-expanded": !!(J || (Ae && V)),
      "data-testid": h.testId,
      style: {
        "--index": D,
        "--toasts-before": D,
        "--z-index": G.length - D,
        "--offset": `${re ? ur : Rt.current}px`,
        "--initial-height": Ae ? "auto" : `${Wo}px`,
        ...le,
        ...h.style,
      },
      onDragEnd: () => {
        ie(!1), $(null), (gn.current = null);
      },
      onPointerDown: (he) => {
        he.button !== 2 &&
          ($n ||
            !tn ||
            ((Qr.current = new Date()),
            Un(Rt.current),
            he.target.setPointerCapture(he.pointerId),
            he.target.tagName !== "BUTTON" &&
              (ie(!0), (gn.current = { x: he.clientX, y: he.clientY }))));
      },
      onPointerUp: () => {
        var he, Fe, $e;
        if (we || !tn) return;
        gn.current = null;
        const ot = Number(
            ((he = St.current) == null
              ? void 0
              : he.style
                  .getPropertyValue("--swipe-amount-x")
                  .replace("px", "")) || 0
          ),
          xn = Number(
            ((Fe = St.current) == null
              ? void 0
              : Fe.style
                  .getPropertyValue("--swipe-amount-y")
                  .replace("px", "")) || 0
          ),
          Ve =
            new Date().getTime() -
            (($e = Qr.current) == null ? void 0 : $e.getTime()),
          Ye = ne === "x" ? ot : xn,
          vn = Math.abs(Ye) / Ve;
        if (Math.abs(Ye) >= oy || vn > 0.11) {
          Un(Rt.current),
            h.onDismiss == null || h.onDismiss.call(h, h),
            I(
              ne === "x" ? (ot > 0 ? "right" : "left") : xn > 0 ? "down" : "up"
            ),
            At(),
            ze(!0);
          return;
        } else {
          var tt, kt;
          (tt = St.current) == null ||
            tt.style.setProperty("--swipe-amount-x", "0px"),
            (kt = St.current) == null ||
              kt.style.setProperty("--swipe-amount-y", "0px");
        }
        ft(!1), ie(!1), $(null);
      },
      onPointerMove: (he) => {
        var Fe, $e, ot;
        if (
          !gn.current ||
          !tn ||
          ((Fe = window.getSelection()) == null
            ? void 0
            : Fe.toString().length) > 0
        )
          return;
        const Ve = he.clientY - gn.current.y,
          Ye = he.clientX - gn.current.x;
        var vn;
        const tt = (vn = o.swipeDirections) != null ? vn : ly(be);
        !ne &&
          (Math.abs(Ye) > 1 || Math.abs(Ve) > 1) &&
          $(Math.abs(Ye) > Math.abs(Ve) ? "x" : "y");
        let kt = { x: 0, y: 0 };
        const wn = (Pt) => 1 / (1.5 + Math.abs(Pt) / 20);
        if (ne === "y") {
          if (tt.includes("top") || tt.includes("bottom"))
            if (
              (tt.includes("top") && Ve < 0) ||
              (tt.includes("bottom") && Ve > 0)
            )
              kt.y = Ve;
            else {
              const Pt = Ve * wn(Ve);
              kt.y = Math.abs(Pt) < Math.abs(Ve) ? Pt : Ve;
            }
        } else if (ne === "x" && (tt.includes("left") || tt.includes("right")))
          if (
            (tt.includes("left") && Ye < 0) ||
            (tt.includes("right") && Ye > 0)
          )
            kt.x = Ye;
          else {
            const Pt = Ye * wn(Ye);
            kt.x = Math.abs(Pt) < Math.abs(Ye) ? Pt : Ye;
          }
        (Math.abs(kt.x) > 0 || Math.abs(kt.y) > 0) && ft(!0),
          ($e = St.current) == null ||
            $e.style.setProperty("--swipe-amount-x", `${kt.x}px`),
          (ot = St.current) == null ||
            ot.style.setProperty("--swipe-amount-y", `${kt.y}px`);
      },
    },
    qr && !h.jsx && et !== "loading"
      ? L.createElement(
          "button",
          {
            "aria-label": P,
            "data-disabled": $n,
            "data-close-button": !0,
            onClick:
              $n || !tn
                ? () => {}
                : () => {
                    At(), h.onDismiss == null || h.onDismiss.call(h, h);
                  },
            className: Kt(
              oe?.closeButton,
              h == null || (u = h.classNames) == null ? void 0 : u.closeButton
            ),
          },
          (Jr = fe?.close) != null ? Jr : $g
        )
      : null,
    (et || h.icon || h.promise) &&
      h.icon !== null &&
      (fe?.[et] !== null || h.icon)
      ? L.createElement(
          "div",
          {
            "data-icon": "",
            className: Kt(
              oe?.icon,
              h == null || (d = h.classNames) == null ? void 0 : d.icon
            ),
          },
          h.promise || (h.type === "loading" && !h.icon)
            ? h.icon || Yr()
            : null,
          h.type !== "loading" ? yn : null
        )
      : null,
    L.createElement(
      "div",
      {
        "data-content": "",
        className: Kt(
          oe?.content,
          h == null || (f = h.classNames) == null ? void 0 : f.content
        ),
      },
      L.createElement(
        "div",
        {
          "data-title": "",
          className: Kt(
            oe?.title,
            h == null || (m = h.classNames) == null ? void 0 : m.title
          ),
        },
        h.jsx ? h.jsx : typeof h.title == "function" ? h.title() : h.title
      ),
      h.description
        ? L.createElement(
            "div",
            {
              "data-description": "",
              className: Kt(
                Xe,
                Qo,
                oe?.description,
                h == null || (g = h.classNames) == null ? void 0 : g.description
              ),
            },
            typeof h.description == "function" ? h.description() : h.description
          )
        : null
    ),
    L.isValidElement(h.cancel)
      ? h.cancel
      : h.cancel && sl(h.cancel)
      ? L.createElement(
          "button",
          {
            "data-button": !0,
            "data-cancel": !0,
            style: h.cancelButtonStyle || Y,
            onClick: (he) => {
              sl(h.cancel) &&
                tn &&
                (h.cancel.onClick == null ||
                  h.cancel.onClick.call(h.cancel, he),
                At());
            },
            className: Kt(
              oe?.cancelButton,
              h == null || (v = h.classNames) == null ? void 0 : v.cancelButton
            ),
          },
          h.cancel.label
        )
      : null,
    L.isValidElement(h.action)
      ? h.action
      : h.action && sl(h.action)
      ? L.createElement(
          "button",
          {
            "data-button": !0,
            "data-action": !0,
            style: h.actionButtonStyle || _e,
            onClick: (he) => {
              sl(h.action) &&
                (h.action.onClick == null ||
                  h.action.onClick.call(h.action, he),
                !he.defaultPrevented && At());
            },
            className: Kt(
              oe?.actionButton,
              h == null || (y = h.classNames) == null ? void 0 : y.actionButton
            ),
          },
          h.action.label
        )
      : null
  );
};
function Ud() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  const o = document.documentElement.getAttribute("dir");
  return o === "auto" || !o
    ? window.getComputedStyle(document.documentElement).direction
    : o;
}
function iy(o, l) {
  const s = {};
  return (
    [o, l].forEach((u, d) => {
      const f = d === 1,
        m = f ? "--mobile-offset" : "--offset",
        g = f ? ty : ey;
      function v(y) {
        ["top", "right", "bottom", "left"].forEach((w) => {
          s[`${m}-${w}`] = typeof y == "number" ? `${y}px` : y;
        });
      }
      typeof u == "number" || typeof u == "string"
        ? v(u)
        : typeof u == "object"
        ? ["top", "right", "bottom", "left"].forEach((y) => {
            u[y] === void 0
              ? (s[`${m}-${y}`] = g)
              : (s[`${m}-${y}`] = typeof u[y] == "number" ? `${u[y]}px` : u[y]);
          })
        : v(g);
    }),
    s
  );
}
const cy = L.forwardRef(function (l, s) {
    const {
        id: u,
        invert: d,
        position: f = "bottom-right",
        hotkey: m = ["altKey", "KeyT"],
        expand: g,
        closeButton: v,
        className: y,
        offset: w,
        mobileOffset: h,
        theme: A = "light",
        richColors: F,
        duration: j,
        style: T,
        visibleToasts: R = Xg,
        toastOptions: D,
        dir: G = Ud(),
        gap: J = ry,
        icons: U,
        containerAriaLabel: O = "Notifications",
      } = l,
      [Q, le] = L.useState([]),
      Y = L.useMemo(
        () =>
          u
            ? Q.filter((V) => V.toasterId === u)
            : Q.filter((V) => !V.toasterId),
        [Q, u]
      ),
      _e = L.useMemo(
        () =>
          Array.from(
            new Set(
              [f].concat(Y.filter((V) => V.position).map((V) => V.position))
            )
          ),
        [Y, f]
      ),
      [He, Xe] = L.useState([]),
      [Re, be] = L.useState(!1),
      [Ce, Ae] = L.useState(!1),
      [oe, fe] = L.useState(
        A !== "system"
          ? A
          : typeof window < "u" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
      ),
      P = L.useRef(null),
      ne = m.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      $ = L.useRef(null),
      S = L.useRef(!1),
      I = L.useCallback((V) => {
        le((q) => {
          var re;
          return (
            ((re = q.find((pe) => pe.id === V.id)) != null && re.delete) ||
              vt.dismiss(V.id),
            q.filter(({ id: pe }) => pe !== V.id)
          );
        });
      }, []);
    return (
      L.useEffect(
        () =>
          vt.subscribe((V) => {
            if (V.dismiss) {
              requestAnimationFrame(() => {
                le((q) =>
                  q.map((re) => (re.id === V.id ? { ...re, delete: !0 } : re))
                );
              });
              return;
            }
            setTimeout(() => {
              v0.flushSync(() => {
                le((q) => {
                  const re = q.findIndex((pe) => pe.id === V.id);
                  return re !== -1
                    ? [
                        ...q.slice(0, re),
                        { ...q[re], ...V },
                        ...q.slice(re + 1),
                      ]
                    : [V, ...q];
                });
              });
            });
          }),
        [Q]
      ),
      L.useEffect(() => {
        if (A !== "system") {
          fe(A);
          return;
        }
        if (
          (A === "system" &&
            (window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
              ? fe("dark")
              : fe("light")),
          typeof window > "u")
        )
          return;
        const V = window.matchMedia("(prefers-color-scheme: dark)");
        try {
          V.addEventListener("change", ({ matches: q }) => {
            fe(q ? "dark" : "light");
          });
        } catch {
          V.addListener(({ matches: re }) => {
            try {
              fe(re ? "dark" : "light");
            } catch (pe) {
              console.error(pe);
            }
          });
        }
      }, [A]),
      L.useEffect(() => {
        Q.length <= 1 && be(!1);
      }, [Q]),
      L.useEffect(() => {
        const V = (q) => {
          var re;
          if (m.every((ie) => q[ie] || q.code === ie)) {
            var ce;
            be(!0), (ce = P.current) == null || ce.focus();
          }
          q.code === "Escape" &&
            (document.activeElement === P.current ||
              ((re = P.current) != null &&
                re.contains(document.activeElement))) &&
            be(!1);
        };
        return (
          document.addEventListener("keydown", V),
          () => document.removeEventListener("keydown", V)
        );
      }, [m]),
      L.useEffect(() => {
        if (P.current)
          return () => {
            $.current &&
              ($.current.focus({ preventScroll: !0 }),
              ($.current = null),
              (S.current = !1));
          };
      }, [P.current]),
      L.createElement(
        "section",
        {
          ref: s,
          "aria-label": `${O} ${ne}`,
          tabIndex: -1,
          "aria-live": "polite",
          "aria-relevant": "additions text",
          "aria-atomic": "false",
          suppressHydrationWarning: !0,
        },
        _e.map((V, q) => {
          var re;
          const [pe, ce] = V.split("-");
          return Y.length
            ? L.createElement(
                "ol",
                {
                  key: V,
                  dir: G === "auto" ? Ud() : G,
                  tabIndex: -1,
                  ref: P,
                  className: y,
                  "data-sonner-toaster": !0,
                  "data-sonner-theme": oe,
                  "data-y-position": pe,
                  "data-x-position": ce,
                  style: {
                    "--front-toast-height": `${
                      ((re = He[0]) == null ? void 0 : re.height) || 0
                    }px`,
                    "--width": `${ny}px`,
                    "--gap": `${J}px`,
                    ...T,
                    ...iy(w, h),
                  },
                  onBlur: (ie) => {
                    S.current &&
                      !ie.currentTarget.contains(ie.relatedTarget) &&
                      ((S.current = !1),
                      $.current &&
                        ($.current.focus({ preventScroll: !0 }),
                        ($.current = null)));
                  },
                  onFocus: (ie) => {
                    (ie.target instanceof HTMLElement &&
                      ie.target.dataset.dismissible === "false") ||
                      S.current ||
                      ((S.current = !0), ($.current = ie.relatedTarget));
                  },
                  onMouseEnter: () => be(!0),
                  onMouseMove: () => be(!0),
                  onMouseLeave: () => {
                    Ce || be(!1);
                  },
                  onDragEnd: () => be(!1),
                  onPointerDown: (ie) => {
                    (ie.target instanceof HTMLElement &&
                      ie.target.dataset.dismissible === "false") ||
                      Ae(!0);
                  },
                  onPointerUp: () => Ae(!1),
                },
                Y.filter(
                  (ie) => (!ie.position && q === 0) || ie.position === V
                ).map((ie, we) => {
                  var ze, Nt;
                  return L.createElement(ay, {
                    key: ie.id,
                    icons: U,
                    index: we,
                    toast: ie,
                    defaultRichColors: F,
                    duration: (ze = D?.duration) != null ? ze : j,
                    className: D?.className,
                    descriptionClassName: D?.descriptionClassName,
                    invert: d,
                    visibleToasts: R,
                    closeButton: (Nt = D?.closeButton) != null ? Nt : v,
                    interacting: Ce,
                    position: V,
                    style: D?.style,
                    unstyled: D?.unstyled,
                    classNames: D?.classNames,
                    cancelButtonStyle: D?.cancelButtonStyle,
                    actionButtonStyle: D?.actionButtonStyle,
                    closeButtonAriaLabel: D?.closeButtonAriaLabel,
                    removeToast: I,
                    toasts: Y.filter((ft) => ft.position == ie.position),
                    heights: He.filter((ft) => ft.position == ie.position),
                    setHeights: Xe,
                    expandByDefault: g,
                    gap: J,
                    expanded: Re,
                    swipeDirections: l.swipeDirections,
                  });
                })
              )
            : null;
        })
      )
    );
  }),
  uy = [
    {
      id: 1,
      name: "Programming / Software Engineering",
      created_at: "2024-01-01T00:00:00Z",
    },
    {
      id: 2,
      name: "Software Architecture",
      created_at: "2024-01-01T00:00:00Z",
    },
    {
      id: 3,
      name: "Algorithms / Data Structures",
      created_at: "2024-01-01T00:00:00Z",
    },
    {
      id: 4,
      name: "AI / Machine Learning",
      created_at: "2024-01-01T00:00:00Z",
    },
    { id: 5, name: "Networking", created_at: "2024-01-01T00:00:00Z" },
    { id: 6, name: "Operating Systems", created_at: "2024-01-01T00:00:00Z" },
    { id: 7, name: "Databases", created_at: "2024-01-01T00:00:00Z" },
    { id: 8, name: "Cybersecurity", created_at: "2024-01-01T00:00:00Z" },
    { id: 9, name: "Programming / Python", created_at: "2024-01-01T00:00:00Z" },
    {
      id: 10,
      name: "Операционные системы",
      created_at: "2024-01-01T00:00:00Z",
    },
    {
      id: 11,
      name: "Novel / American Classic",
      created_at: "2024-01-01T00:00:00Z",
    },
    {
      id: 12,
      name: "Short Stories / Armenian Prose",
      created_at: "2024-01-01T00:00:00Z",
    },
    {
      id: 13,
      name: "Armenian Fairy Tale / Classic",
      created_at: "2024-01-01T00:00:00Z",
    },
    { id: 14, name: "Novel / Modernism", created_at: "2024-01-01T00:00:00Z" },
  ],
  dy = [
    {
      id: 1,
      borrowed_at: new Date(Date.now() - 7200 * 60 * 1e3).toISOString(),
      extended_at: null,
      user_id: 1,
      book_id: 1,
      borrow_type: "pdf",
      returned_at: null,
    },
    {
      id: 2,
      borrowed_at: new Date(Date.now() - 288 * 60 * 60 * 1e3).toISOString(),
      extended_at: new Date(Date.now() - 7200 * 60 * 1e3).toISOString(),
      user_id: 1,
      book_id: 5,
      borrow_type: "physical",
      pickup_location: "Գրադարան, 3-րդ հարկ, Պատմության բաժին",
      returned_at: null,
    },
    {
      id: 3,
      borrowed_at: new Date(Date.now() - 480 * 60 * 60 * 1e3).toISOString(),
      extended_at: new Date(Date.now() - 312 * 60 * 60 * 1e3).toISOString(),
      user_id: 1,
      book_id: 2,
      borrow_type: "pdf",
      returned_at: null,
    },
    {
      id: 4,
      borrowed_at: new Date(Date.now() - 4320 * 60 * 1e3).toISOString(),
      extended_at: null,
      user_id: 1,
      book_id: 7,
      borrow_type: "physical",
      pickup_location: "Գրադարան, 2-րդ հարկ, Մշակույթի բաժին",
      returned_at: null,
    },
  ];
function Wf(o, l) {
  return function () {
    return o.apply(l, arguments);
  };
}
const { toString: fy } = Object.prototype,
  { getPrototypeOf: Bi } = Object,
  { iterator: xl, toStringTag: $f } = Symbol,
  vl = ((o) => (l) => {
    const s = fy.call(l);
    return o[s] || (o[s] = s.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  Qt = (o) => ((o = o.toLowerCase()), (l) => vl(l) === o),
  wl = (o) => (l) => typeof l === o,
  { isArray: Vr } = Array,
  Br = wl("undefined");
function Bo(o) {
  return (
    o !== null &&
    !Br(o) &&
    o.constructor !== null &&
    !Br(o.constructor) &&
    wt(o.constructor.isBuffer) &&
    o.constructor.isBuffer(o)
  );
}
const Qf = Qt("ArrayBuffer");
function py(o) {
  let l;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView
      ? (l = ArrayBuffer.isView(o))
      : (l = o && o.buffer && Qf(o.buffer)),
    l
  );
}
const my = wl("string"),
  wt = wl("function"),
  qf = wl("number"),
  Uo = (o) => o !== null && typeof o == "object",
  hy = (o) => o === !0 || o === !1,
  al = (o) => {
    if (vl(o) !== "object") return !1;
    const l = Bi(o);
    return (
      (l === null ||
        l === Object.prototype ||
        Object.getPrototypeOf(l) === null) &&
      !($f in o) &&
      !(xl in o)
    );
  },
  gy = (o) => {
    if (!Uo(o) || Bo(o)) return !1;
    try {
      return (
        Object.keys(o).length === 0 &&
        Object.getPrototypeOf(o) === Object.prototype
      );
    } catch {
      return !1;
    }
  },
  yy = Qt("Date"),
  xy = Qt("File"),
  vy = Qt("Blob"),
  wy = Qt("FileList"),
  by = (o) => Uo(o) && wt(o.pipe),
  Ny = (o) => {
    let l;
    return (
      o &&
      ((typeof FormData == "function" && o instanceof FormData) ||
        (wt(o.append) &&
          ((l = vl(o)) === "formdata" ||
            (l === "object" &&
              wt(o.toString) &&
              o.toString() === "[object FormData]"))))
    );
  },
  Sy = Qt("URLSearchParams"),
  [ky, jy, Ey, Cy] = ["ReadableStream", "Request", "Response", "Headers"].map(
    Qt
  ),
  _y = (o) =>
    o.trim ? o.trim() : o.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Ho(o, l, { allOwnKeys: s = !1 } = {}) {
  if (o === null || typeof o > "u") return;
  let u, d;
  if ((typeof o != "object" && (o = [o]), Vr(o)))
    for (u = 0, d = o.length; u < d; u++) l.call(null, o[u], u, o);
  else {
    if (Bo(o)) return;
    const f = s ? Object.getOwnPropertyNames(o) : Object.keys(o),
      m = f.length;
    let g;
    for (u = 0; u < m; u++) (g = f[u]), l.call(null, o[g], g, o);
  }
}
function Gf(o, l) {
  if (Bo(o)) return null;
  l = l.toLowerCase();
  const s = Object.keys(o);
  let u = s.length,
    d;
  for (; u-- > 0; ) if (((d = s[u]), l === d.toLowerCase())) return d;
  return null;
}
const ar =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
      ? self
      : typeof window < "u"
      ? window
      : global,
  Yf = (o) => !Br(o) && o !== ar;
function bi() {
  const { caseless: o, skipUndefined: l } = (Yf(this) && this) || {},
    s = {},
    u = (d, f) => {
      const m = (o && Gf(s, f)) || f;
      al(s[m]) && al(d)
        ? (s[m] = bi(s[m], d))
        : al(d)
        ? (s[m] = bi({}, d))
        : Vr(d)
        ? (s[m] = d.slice())
        : (!l || !Br(d)) && (s[m] = d);
    };
  for (let d = 0, f = arguments.length; d < f; d++)
    arguments[d] && Ho(arguments[d], u);
  return s;
}
const Ry = (o, l, s, { allOwnKeys: u } = {}) => (
    Ho(
      l,
      (d, f) => {
        s && wt(d) ? (o[f] = Wf(d, s)) : (o[f] = d);
      },
      { allOwnKeys: u }
    ),
    o
  ),
  Ay = (o) => (o.charCodeAt(0) === 65279 && (o = o.slice(1)), o),
  Py = (o, l, s, u) => {
    (o.prototype = Object.create(l.prototype, u)),
      (o.prototype.constructor = o),
      Object.defineProperty(o, "super", { value: l.prototype }),
      s && Object.assign(o.prototype, s);
  },
  Ty = (o, l, s, u) => {
    let d, f, m;
    const g = {};
    if (((l = l || {}), o == null)) return l;
    do {
      for (d = Object.getOwnPropertyNames(o), f = d.length; f-- > 0; )
        (m = d[f]), (!u || u(m, o, l)) && !g[m] && ((l[m] = o[m]), (g[m] = !0));
      o = s !== !1 && Bi(o);
    } while (o && (!s || s(o, l)) && o !== Object.prototype);
    return l;
  },
  Oy = (o, l, s) => {
    (o = String(o)),
      (s === void 0 || s > o.length) && (s = o.length),
      (s -= l.length);
    const u = o.indexOf(l, s);
    return u !== -1 && u === s;
  },
  Iy = (o) => {
    if (!o) return null;
    if (Vr(o)) return o;
    let l = o.length;
    if (!qf(l)) return null;
    const s = new Array(l);
    for (; l-- > 0; ) s[l] = o[l];
    return s;
  },
  zy = (
    (o) => (l) =>
      o && l instanceof o
  )(typeof Uint8Array < "u" && Bi(Uint8Array)),
  Dy = (o, l) => {
    const u = (o && o[xl]).call(o);
    let d;
    for (; (d = u.next()) && !d.done; ) {
      const f = d.value;
      l.call(o, f[0], f[1]);
    }
  },
  My = (o, l) => {
    let s;
    const u = [];
    for (; (s = o.exec(l)) !== null; ) u.push(s);
    return u;
  },
  Ly = Qt("HTMLFormElement"),
  Fy = (o) =>
    o.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (s, u, d) {
      return u.toUpperCase() + d;
    }),
  Hd = (
    ({ hasOwnProperty: o }) =>
    (l, s) =>
      o.call(l, s)
  )(Object.prototype),
  By = Qt("RegExp"),
  Jf = (o, l) => {
    const s = Object.getOwnPropertyDescriptors(o),
      u = {};
    Ho(s, (d, f) => {
      let m;
      (m = l(d, f, o)) !== !1 && (u[f] = m || d);
    }),
      Object.defineProperties(o, u);
  },
  Uy = (o) => {
    Jf(o, (l, s) => {
      if (wt(o) && ["arguments", "caller", "callee"].indexOf(s) !== -1)
        return !1;
      const u = o[s];
      if (wt(u)) {
        if (((l.enumerable = !1), "writable" in l)) {
          l.writable = !1;
          return;
        }
        l.set ||
          (l.set = () => {
            throw Error("Can not rewrite read-only method '" + s + "'");
          });
      }
    });
  },
  Hy = (o, l) => {
    const s = {},
      u = (d) => {
        d.forEach((f) => {
          s[f] = !0;
        });
      };
    return Vr(o) ? u(o) : u(String(o).split(l)), s;
  },
  Vy = () => {},
  Wy = (o, l) => (o != null && Number.isFinite((o = +o)) ? o : l);
function $y(o) {
  return !!(o && wt(o.append) && o[$f] === "FormData" && o[xl]);
}
const Qy = (o) => {
    const l = new Array(10),
      s = (u, d) => {
        if (Uo(u)) {
          if (l.indexOf(u) >= 0) return;
          if (Bo(u)) return u;
          if (!("toJSON" in u)) {
            l[d] = u;
            const f = Vr(u) ? [] : {};
            return (
              Ho(u, (m, g) => {
                const v = s(m, d + 1);
                !Br(v) && (f[g] = v);
              }),
              (l[d] = void 0),
              f
            );
          }
        }
        return u;
      };
    return s(o, 0);
  },
  qy = Qt("AsyncFunction"),
  Gy = (o) => o && (Uo(o) || wt(o)) && wt(o.then) && wt(o.catch),
  Zf = ((o, l) =>
    o
      ? setImmediate
      : l
      ? ((s, u) => (
          ar.addEventListener(
            "message",
            ({ source: d, data: f }) => {
              d === ar && f === s && u.length && u.shift()();
            },
            !1
          ),
          (d) => {
            u.push(d), ar.postMessage(s, "*");
          }
        ))(`axios@${Math.random()}`, [])
      : (s) => setTimeout(s))(
    typeof setImmediate == "function",
    wt(ar.postMessage)
  ),
  Yy =
    typeof queueMicrotask < "u"
      ? queueMicrotask.bind(ar)
      : (typeof process < "u" && process.nextTick) || Zf,
  Jy = (o) => o != null && wt(o[xl]),
  _ = {
    isArray: Vr,
    isArrayBuffer: Qf,
    isBuffer: Bo,
    isFormData: Ny,
    isArrayBufferView: py,
    isString: my,
    isNumber: qf,
    isBoolean: hy,
    isObject: Uo,
    isPlainObject: al,
    isEmptyObject: gy,
    isReadableStream: ky,
    isRequest: jy,
    isResponse: Ey,
    isHeaders: Cy,
    isUndefined: Br,
    isDate: yy,
    isFile: xy,
    isBlob: vy,
    isRegExp: By,
    isFunction: wt,
    isStream: by,
    isURLSearchParams: Sy,
    isTypedArray: zy,
    isFileList: wy,
    forEach: Ho,
    merge: bi,
    extend: Ry,
    trim: _y,
    stripBOM: Ay,
    inherits: Py,
    toFlatObject: Ty,
    kindOf: vl,
    kindOfTest: Qt,
    endsWith: Oy,
    toArray: Iy,
    forEachEntry: Dy,
    matchAll: My,
    isHTMLForm: Ly,
    hasOwnProperty: Hd,
    hasOwnProp: Hd,
    reduceDescriptors: Jf,
    freezeMethods: Uy,
    toObjectSet: Hy,
    toCamelCase: Fy,
    noop: Vy,
    toFiniteNumber: Wy,
    findKey: Gf,
    global: ar,
    isContextDefined: Yf,
    isSpecCompliantForm: $y,
    toJSONObject: Qy,
    isAsyncFn: qy,
    isThenable: Gy,
    setImmediate: Zf,
    asap: Yy,
    isIterable: Jy,
  };
function ge(o, l, s, u, d) {
  Error.call(this),
    Error.captureStackTrace
      ? Error.captureStackTrace(this, this.constructor)
      : (this.stack = new Error().stack),
    (this.message = o),
    (this.name = "AxiosError"),
    l && (this.code = l),
    s && (this.config = s),
    u && (this.request = u),
    d && ((this.response = d), (this.status = d.status ? d.status : null));
}
_.inherits(ge, Error, {
  toJSON: function () {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: _.toJSONObject(this.config),
      code: this.code,
      status: this.status,
    };
  },
});
const Kf = ge.prototype,
  Xf = {};
[
  "ERR_BAD_OPTION_VALUE",
  "ERR_BAD_OPTION",
  "ECONNABORTED",
  "ETIMEDOUT",
  "ERR_NETWORK",
  "ERR_FR_TOO_MANY_REDIRECTS",
  "ERR_DEPRECATED",
  "ERR_BAD_RESPONSE",
  "ERR_BAD_REQUEST",
  "ERR_CANCELED",
  "ERR_NOT_SUPPORT",
  "ERR_INVALID_URL",
].forEach((o) => {
  Xf[o] = { value: o };
});
Object.defineProperties(ge, Xf);
Object.defineProperty(Kf, "isAxiosError", { value: !0 });
ge.from = (o, l, s, u, d, f) => {
  const m = Object.create(Kf);
  _.toFlatObject(
    o,
    m,
    function (w) {
      return w !== Error.prototype;
    },
    (y) => y !== "isAxiosError"
  );
  const g = o && o.message ? o.message : "Error",
    v = l == null && o ? o.code : l;
  return (
    ge.call(m, g, v, s, u, d),
    o &&
      m.cause == null &&
      Object.defineProperty(m, "cause", { value: o, configurable: !0 }),
    (m.name = (o && o.name) || "Error"),
    f && Object.assign(m, f),
    m
  );
};
const Zy = null;
function Ni(o) {
  return _.isPlainObject(o) || _.isArray(o);
}
function ep(o) {
  return _.endsWith(o, "[]") ? o.slice(0, -2) : o;
}
function Vd(o, l, s) {
  return o
    ? o
        .concat(l)
        .map(function (d, f) {
          return (d = ep(d)), !s && f ? "[" + d + "]" : d;
        })
        .join(s ? "." : "")
    : l;
}
function Ky(o) {
  return _.isArray(o) && !o.some(Ni);
}
const Xy = _.toFlatObject(_, {}, null, function (l) {
  return /^is[A-Z]/.test(l);
});
function bl(o, l, s) {
  if (!_.isObject(o)) throw new TypeError("target must be an object");
  (l = l || new FormData()),
    (s = _.toFlatObject(
      s,
      { metaTokens: !0, dots: !1, indexes: !1 },
      !1,
      function (T, R) {
        return !_.isUndefined(R[T]);
      }
    ));
  const u = s.metaTokens,
    d = s.visitor || w,
    f = s.dots,
    m = s.indexes,
    v = (s.Blob || (typeof Blob < "u" && Blob)) && _.isSpecCompliantForm(l);
  if (!_.isFunction(d)) throw new TypeError("visitor must be a function");
  function y(j) {
    if (j === null) return "";
    if (_.isDate(j)) return j.toISOString();
    if (_.isBoolean(j)) return j.toString();
    if (!v && _.isBlob(j))
      throw new ge("Blob is not supported. Use a Buffer instead.");
    return _.isArrayBuffer(j) || _.isTypedArray(j)
      ? v && typeof Blob == "function"
        ? new Blob([j])
        : Buffer.from(j)
      : j;
  }
  function w(j, T, R) {
    let D = j;
    if (j && !R && typeof j == "object") {
      if (_.endsWith(T, "{}"))
        (T = u ? T : T.slice(0, -2)), (j = JSON.stringify(j));
      else if (
        (_.isArray(j) && Ky(j)) ||
        ((_.isFileList(j) || _.endsWith(T, "[]")) && (D = _.toArray(j)))
      )
        return (
          (T = ep(T)),
          D.forEach(function (J, U) {
            !(_.isUndefined(J) || J === null) &&
              l.append(
                m === !0 ? Vd([T], U, f) : m === null ? T : T + "[]",
                y(J)
              );
          }),
          !1
        );
    }
    return Ni(j) ? !0 : (l.append(Vd(R, T, f), y(j)), !1);
  }
  const h = [],
    A = Object.assign(Xy, {
      defaultVisitor: w,
      convertValue: y,
      isVisitable: Ni,
    });
  function F(j, T) {
    if (!_.isUndefined(j)) {
      if (h.indexOf(j) !== -1)
        throw Error("Circular reference detected in " + T.join("."));
      h.push(j),
        _.forEach(j, function (D, G) {
          (!(_.isUndefined(D) || D === null) &&
            d.call(l, D, _.isString(G) ? G.trim() : G, T, A)) === !0 &&
            F(D, T ? T.concat(G) : [G]);
        }),
        h.pop();
    }
  }
  if (!_.isObject(o)) throw new TypeError("data must be an object");
  return F(o), l;
}
function Wd(o) {
  const l = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0",
  };
  return encodeURIComponent(o).replace(/[!'()~]|%20|%00/g, function (u) {
    return l[u];
  });
}
function Ui(o, l) {
  (this._pairs = []), o && bl(o, this, l);
}
const tp = Ui.prototype;
tp.append = function (l, s) {
  this._pairs.push([l, s]);
};
tp.toString = function (l) {
  const s = l
    ? function (u) {
        return l.call(this, u, Wd);
      }
    : Wd;
  return this._pairs
    .map(function (d) {
      return s(d[0]) + "=" + s(d[1]);
    }, "")
    .join("&");
};
function ex(o) {
  return encodeURIComponent(o)
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",")
    .replace(/%20/g, "+");
}
function np(o, l, s) {
  if (!l) return o;
  const u = (s && s.encode) || ex;
  _.isFunction(s) && (s = { serialize: s });
  const d = s && s.serialize;
  let f;
  if (
    (d
      ? (f = d(l, s))
      : (f = _.isURLSearchParams(l) ? l.toString() : new Ui(l, s).toString(u)),
    f)
  ) {
    const m = o.indexOf("#");
    m !== -1 && (o = o.slice(0, m)),
      (o += (o.indexOf("?") === -1 ? "?" : "&") + f);
  }
  return o;
}
class $d {
  constructor() {
    this.handlers = [];
  }
  use(l, s, u) {
    return (
      this.handlers.push({
        fulfilled: l,
        rejected: s,
        synchronous: u ? u.synchronous : !1,
        runWhen: u ? u.runWhen : null,
      }),
      this.handlers.length - 1
    );
  }
  eject(l) {
    this.handlers[l] && (this.handlers[l] = null);
  }
  clear() {
    this.handlers && (this.handlers = []);
  }
  forEach(l) {
    _.forEach(this.handlers, function (u) {
      u !== null && l(u);
    });
  }
}
const rp = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
  },
  tx = typeof URLSearchParams < "u" ? URLSearchParams : Ui,
  nx = typeof FormData < "u" ? FormData : null,
  rx = typeof Blob < "u" ? Blob : null,
  ox = {
    isBrowser: !0,
    classes: { URLSearchParams: tx, FormData: nx, Blob: rx },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  Hi = typeof window < "u" && typeof document < "u",
  Si = (typeof navigator == "object" && navigator) || void 0,
  sx =
    Hi &&
    (!Si || ["ReactNative", "NativeScript", "NS"].indexOf(Si.product) < 0),
  lx =
    typeof WorkerGlobalScope < "u" &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == "function",
  ax = (Hi && window.location.href) || "http://localhost",
  ix = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: Hi,
        hasStandardBrowserEnv: sx,
        hasStandardBrowserWebWorkerEnv: lx,
        navigator: Si,
        origin: ax,
      },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ct = { ...ix, ...ox };
function cx(o, l) {
  return bl(o, new ct.classes.URLSearchParams(), {
    visitor: function (s, u, d, f) {
      return ct.isNode && _.isBuffer(s)
        ? (this.append(u, s.toString("base64")), !1)
        : f.defaultVisitor.apply(this, arguments);
    },
    ...l,
  });
}
function ux(o) {
  return _.matchAll(/\w+|\[(\w*)]/g, o).map((l) =>
    l[0] === "[]" ? "" : l[1] || l[0]
  );
}
function dx(o) {
  const l = {},
    s = Object.keys(o);
  let u;
  const d = s.length;
  let f;
  for (u = 0; u < d; u++) (f = s[u]), (l[f] = o[f]);
  return l;
}
function op(o) {
  function l(s, u, d, f) {
    let m = s[f++];
    if (m === "__proto__") return !0;
    const g = Number.isFinite(+m),
      v = f >= s.length;
    return (
      (m = !m && _.isArray(d) ? d.length : m),
      v
        ? (_.hasOwnProp(d, m) ? (d[m] = [d[m], u]) : (d[m] = u), !g)
        : ((!d[m] || !_.isObject(d[m])) && (d[m] = []),
          l(s, u, d[m], f) && _.isArray(d[m]) && (d[m] = dx(d[m])),
          !g)
    );
  }
  if (_.isFormData(o) && _.isFunction(o.entries)) {
    const s = {};
    return (
      _.forEachEntry(o, (u, d) => {
        l(ux(u), d, s, 0);
      }),
      s
    );
  }
  return null;
}
function fx(o, l, s) {
  if (_.isString(o))
    try {
      return (l || JSON.parse)(o), _.trim(o);
    } catch (u) {
      if (u.name !== "SyntaxError") throw u;
    }
  return (s || JSON.stringify)(o);
}
const Vo = {
  transitional: rp,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (l, s) {
      const u = s.getContentType() || "",
        d = u.indexOf("application/json") > -1,
        f = _.isObject(l);
      if ((f && _.isHTMLForm(l) && (l = new FormData(l)), _.isFormData(l)))
        return d ? JSON.stringify(op(l)) : l;
      if (
        _.isArrayBuffer(l) ||
        _.isBuffer(l) ||
        _.isStream(l) ||
        _.isFile(l) ||
        _.isBlob(l) ||
        _.isReadableStream(l)
      )
        return l;
      if (_.isArrayBufferView(l)) return l.buffer;
      if (_.isURLSearchParams(l))
        return (
          s.setContentType(
            "application/x-www-form-urlencoded;charset=utf-8",
            !1
          ),
          l.toString()
        );
      let g;
      if (f) {
        if (u.indexOf("application/x-www-form-urlencoded") > -1)
          return cx(l, this.formSerializer).toString();
        if ((g = _.isFileList(l)) || u.indexOf("multipart/form-data") > -1) {
          const v = this.env && this.env.FormData;
          return bl(
            g ? { "files[]": l } : l,
            v && new v(),
            this.formSerializer
          );
        }
      }
      return f || d ? (s.setContentType("application/json", !1), fx(l)) : l;
    },
  ],
  transformResponse: [
    function (l) {
      const s = this.transitional || Vo.transitional,
        u = s && s.forcedJSONParsing,
        d = this.responseType === "json";
      if (_.isResponse(l) || _.isReadableStream(l)) return l;
      if (l && _.isString(l) && ((u && !this.responseType) || d)) {
        const m = !(s && s.silentJSONParsing) && d;
        try {
          return JSON.parse(l, this.parseReviver);
        } catch (g) {
          if (m)
            throw g.name === "SyntaxError"
              ? ge.from(g, ge.ERR_BAD_RESPONSE, this, null, this.response)
              : g;
        }
      }
      return l;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: ct.classes.FormData, Blob: ct.classes.Blob },
  validateStatus: function (l) {
    return l >= 200 && l < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0,
    },
  },
};
_.forEach(["delete", "get", "head", "post", "put", "patch"], (o) => {
  Vo.headers[o] = {};
});
const px = _.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent",
  ]),
  mx = (o) => {
    const l = {};
    let s, u, d;
    return (
      o &&
        o
          .split(
            `
`
          )
          .forEach(function (m) {
            (d = m.indexOf(":")),
              (s = m.substring(0, d).trim().toLowerCase()),
              (u = m.substring(d + 1).trim()),
              !(!s || (l[s] && px[s])) &&
                (s === "set-cookie"
                  ? l[s]
                    ? l[s].push(u)
                    : (l[s] = [u])
                  : (l[s] = l[s] ? l[s] + ", " + u : u));
          }),
      l
    );
  },
  Qd = Symbol("internals");
function zo(o) {
  return o && String(o).trim().toLowerCase();
}
function il(o) {
  return o === !1 || o == null ? o : _.isArray(o) ? o.map(il) : String(o);
}
function hx(o) {
  const l = Object.create(null),
    s = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let u;
  for (; (u = s.exec(o)); ) l[u[1]] = u[2];
  return l;
}
const gx = (o) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(o.trim());
function fi(o, l, s, u, d) {
  if (_.isFunction(u)) return u.call(this, l, s);
  if ((d && (l = s), !!_.isString(l))) {
    if (_.isString(u)) return l.indexOf(u) !== -1;
    if (_.isRegExp(u)) return u.test(l);
  }
}
function yx(o) {
  return o
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (l, s, u) => s.toUpperCase() + u);
}
function xx(o, l) {
  const s = _.toCamelCase(" " + l);
  ["get", "set", "has"].forEach((u) => {
    Object.defineProperty(o, u + s, {
      value: function (d, f, m) {
        return this[u].call(this, l, d, f, m);
      },
      configurable: !0,
    });
  });
}
let bt = class {
  constructor(l) {
    l && this.set(l);
  }
  set(l, s, u) {
    const d = this;
    function f(g, v, y) {
      const w = zo(v);
      if (!w) throw new Error("header name must be a non-empty string");
      const h = _.findKey(d, w);
      (!h || d[h] === void 0 || y === !0 || (y === void 0 && d[h] !== !1)) &&
        (d[h || v] = il(g));
    }
    const m = (g, v) => _.forEach(g, (y, w) => f(y, w, v));
    if (_.isPlainObject(l) || l instanceof this.constructor) m(l, s);
    else if (_.isString(l) && (l = l.trim()) && !gx(l)) m(mx(l), s);
    else if (_.isObject(l) && _.isIterable(l)) {
      let g = {},
        v,
        y;
      for (const w of l) {
        if (!_.isArray(w))
          throw TypeError("Object iterator must return a key-value pair");
        g[(y = w[0])] = (v = g[y])
          ? _.isArray(v)
            ? [...v, w[1]]
            : [v, w[1]]
          : w[1];
      }
      m(g, s);
    } else l != null && f(s, l, u);
    return this;
  }
  get(l, s) {
    if (((l = zo(l)), l)) {
      const u = _.findKey(this, l);
      if (u) {
        const d = this[u];
        if (!s) return d;
        if (s === !0) return hx(d);
        if (_.isFunction(s)) return s.call(this, d, u);
        if (_.isRegExp(s)) return s.exec(d);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(l, s) {
    if (((l = zo(l)), l)) {
      const u = _.findKey(this, l);
      return !!(u && this[u] !== void 0 && (!s || fi(this, this[u], u, s)));
    }
    return !1;
  }
  delete(l, s) {
    const u = this;
    let d = !1;
    function f(m) {
      if (((m = zo(m)), m)) {
        const g = _.findKey(u, m);
        g && (!s || fi(u, u[g], g, s)) && (delete u[g], (d = !0));
      }
    }
    return _.isArray(l) ? l.forEach(f) : f(l), d;
  }
  clear(l) {
    const s = Object.keys(this);
    let u = s.length,
      d = !1;
    for (; u--; ) {
      const f = s[u];
      (!l || fi(this, this[f], f, l, !0)) && (delete this[f], (d = !0));
    }
    return d;
  }
  normalize(l) {
    const s = this,
      u = {};
    return (
      _.forEach(this, (d, f) => {
        const m = _.findKey(u, f);
        if (m) {
          (s[m] = il(d)), delete s[f];
          return;
        }
        const g = l ? yx(f) : String(f).trim();
        g !== f && delete s[f], (s[g] = il(d)), (u[g] = !0);
      }),
      this
    );
  }
  concat(...l) {
    return this.constructor.concat(this, ...l);
  }
  toJSON(l) {
    const s = Object.create(null);
    return (
      _.forEach(this, (u, d) => {
        u != null && u !== !1 && (s[d] = l && _.isArray(u) ? u.join(", ") : u);
      }),
      s
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([l, s]) => l + ": " + s).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(l) {
    return l instanceof this ? l : new this(l);
  }
  static concat(l, ...s) {
    const u = new this(l);
    return s.forEach((d) => u.set(d)), u;
  }
  static accessor(l) {
    const u = (this[Qd] = this[Qd] = { accessors: {} }).accessors,
      d = this.prototype;
    function f(m) {
      const g = zo(m);
      u[g] || (xx(d, m), (u[g] = !0));
    }
    return _.isArray(l) ? l.forEach(f) : f(l), this;
  }
};
bt.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization",
]);
_.reduceDescriptors(bt.prototype, ({ value: o }, l) => {
  let s = l[0].toUpperCase() + l.slice(1);
  return {
    get: () => o,
    set(u) {
      this[s] = u;
    },
  };
});
_.freezeMethods(bt);
function pi(o, l) {
  const s = this || Vo,
    u = l || s,
    d = bt.from(u.headers);
  let f = u.data;
  return (
    _.forEach(o, function (g) {
      f = g.call(s, f, d.normalize(), l ? l.status : void 0);
    }),
    d.normalize(),
    f
  );
}
function sp(o) {
  return !!(o && o.__CANCEL__);
}
function Wr(o, l, s) {
  ge.call(this, o ?? "canceled", ge.ERR_CANCELED, l, s),
    (this.name = "CanceledError");
}
_.inherits(Wr, ge, { __CANCEL__: !0 });
function lp(o, l, s) {
  const u = s.config.validateStatus;
  !s.status || !u || u(s.status)
    ? o(s)
    : l(
        new ge(
          "Request failed with status code " + s.status,
          [ge.ERR_BAD_REQUEST, ge.ERR_BAD_RESPONSE][
            Math.floor(s.status / 100) - 4
          ],
          s.config,
          s.request,
          s
        )
      );
}
function vx(o) {
  const l = /^([-+\w]{1,25})(:?\/\/|:)/.exec(o);
  return (l && l[1]) || "";
}
function wx(o, l) {
  o = o || 10;
  const s = new Array(o),
    u = new Array(o);
  let d = 0,
    f = 0,
    m;
  return (
    (l = l !== void 0 ? l : 1e3),
    function (v) {
      const y = Date.now(),
        w = u[f];
      m || (m = y), (s[d] = v), (u[d] = y);
      let h = f,
        A = 0;
      for (; h !== d; ) (A += s[h++]), (h = h % o);
      if (((d = (d + 1) % o), d === f && (f = (f + 1) % o), y - m < l)) return;
      const F = w && y - w;
      return F ? Math.round((A * 1e3) / F) : void 0;
    }
  );
}
function bx(o, l) {
  let s = 0,
    u = 1e3 / l,
    d,
    f;
  const m = (y, w = Date.now()) => {
    (s = w), (d = null), f && (clearTimeout(f), (f = null)), o(...y);
  };
  return [
    (...y) => {
      const w = Date.now(),
        h = w - s;
      h >= u
        ? m(y, w)
        : ((d = y),
          f ||
            (f = setTimeout(() => {
              (f = null), m(d);
            }, u - h)));
    },
    () => d && m(d),
  ];
}
const pl = (o, l, s = 3) => {
    let u = 0;
    const d = wx(50, 250);
    return bx((f) => {
      const m = f.loaded,
        g = f.lengthComputable ? f.total : void 0,
        v = m - u,
        y = d(v),
        w = m <= g;
      u = m;
      const h = {
        loaded: m,
        total: g,
        progress: g ? m / g : void 0,
        bytes: v,
        rate: y || void 0,
        estimated: y && g && w ? (g - m) / y : void 0,
        event: f,
        lengthComputable: g != null,
        [l ? "download" : "upload"]: !0,
      };
      o(h);
    }, s);
  },
  qd = (o, l) => {
    const s = o != null;
    return [(u) => l[0]({ lengthComputable: s, total: o, loaded: u }), l[1]];
  },
  Gd =
    (o) =>
    (...l) =>
      _.asap(() => o(...l)),
  Nx = ct.hasStandardBrowserEnv
    ? ((o, l) => (s) => (
        (s = new URL(s, ct.origin)),
        o.protocol === s.protocol &&
          o.host === s.host &&
          (l || o.port === s.port)
      ))(
        new URL(ct.origin),
        ct.navigator && /(msie|trident)/i.test(ct.navigator.userAgent)
      )
    : () => !0,
  Sx = ct.hasStandardBrowserEnv
    ? {
        write(o, l, s, u, d, f, m) {
          if (typeof document > "u") return;
          const g = [`${o}=${encodeURIComponent(l)}`];
          _.isNumber(s) && g.push(`expires=${new Date(s).toUTCString()}`),
            _.isString(u) && g.push(`path=${u}`),
            _.isString(d) && g.push(`domain=${d}`),
            f === !0 && g.push("secure"),
            _.isString(m) && g.push(`SameSite=${m}`),
            (document.cookie = g.join("; "));
        },
        read(o) {
          if (typeof document > "u") return null;
          const l = document.cookie.match(
            new RegExp("(?:^|; )" + o + "=([^;]*)")
          );
          return l ? decodeURIComponent(l[1]) : null;
        },
        remove(o) {
          this.write(o, "", Date.now() - 864e5, "/");
        },
      }
    : {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function kx(o) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(o);
}
function jx(o, l) {
  return l ? o.replace(/\/?\/$/, "") + "/" + l.replace(/^\/+/, "") : o;
}
function ap(o, l, s) {
  let u = !kx(l);
  return o && (u || s == !1) ? jx(o, l) : l;
}
const Yd = (o) => (o instanceof bt ? { ...o } : o);
function cr(o, l) {
  l = l || {};
  const s = {};
  function u(y, w, h, A) {
    return _.isPlainObject(y) && _.isPlainObject(w)
      ? _.merge.call({ caseless: A }, y, w)
      : _.isPlainObject(w)
      ? _.merge({}, w)
      : _.isArray(w)
      ? w.slice()
      : w;
  }
  function d(y, w, h, A) {
    if (_.isUndefined(w)) {
      if (!_.isUndefined(y)) return u(void 0, y, h, A);
    } else return u(y, w, h, A);
  }
  function f(y, w) {
    if (!_.isUndefined(w)) return u(void 0, w);
  }
  function m(y, w) {
    if (_.isUndefined(w)) {
      if (!_.isUndefined(y)) return u(void 0, y);
    } else return u(void 0, w);
  }
  function g(y, w, h) {
    if (h in l) return u(y, w);
    if (h in o) return u(void 0, y);
  }
  const v = {
    url: f,
    method: f,
    data: f,
    baseURL: m,
    transformRequest: m,
    transformResponse: m,
    paramsSerializer: m,
    timeout: m,
    timeoutMessage: m,
    withCredentials: m,
    withXSRFToken: m,
    adapter: m,
    responseType: m,
    xsrfCookieName: m,
    xsrfHeaderName: m,
    onUploadProgress: m,
    onDownloadProgress: m,
    decompress: m,
    maxContentLength: m,
    maxBodyLength: m,
    beforeRedirect: m,
    transport: m,
    httpAgent: m,
    httpsAgent: m,
    cancelToken: m,
    socketPath: m,
    responseEncoding: m,
    validateStatus: g,
    headers: (y, w, h) => d(Yd(y), Yd(w), h, !0),
  };
  return (
    _.forEach(Object.keys({ ...o, ...l }), function (w) {
      const h = v[w] || d,
        A = h(o[w], l[w], w);
      (_.isUndefined(A) && h !== g) || (s[w] = A);
    }),
    s
  );
}
const ip = (o) => {
    const l = cr({}, o);
    let {
      data: s,
      withXSRFToken: u,
      xsrfHeaderName: d,
      xsrfCookieName: f,
      headers: m,
      auth: g,
    } = l;
    if (
      ((l.headers = m = bt.from(m)),
      (l.url = np(
        ap(l.baseURL, l.url, l.allowAbsoluteUrls),
        o.params,
        o.paramsSerializer
      )),
      g &&
        m.set(
          "Authorization",
          "Basic " +
            btoa(
              (g.username || "") +
                ":" +
                (g.password ? unescape(encodeURIComponent(g.password)) : "")
            )
        ),
      _.isFormData(s))
    ) {
      if (ct.hasStandardBrowserEnv || ct.hasStandardBrowserWebWorkerEnv)
        m.setContentType(void 0);
      else if (_.isFunction(s.getHeaders)) {
        const v = s.getHeaders(),
          y = ["content-type", "content-length"];
        Object.entries(v).forEach(([w, h]) => {
          y.includes(w.toLowerCase()) && m.set(w, h);
        });
      }
    }
    if (
      ct.hasStandardBrowserEnv &&
      (u && _.isFunction(u) && (u = u(l)), u || (u !== !1 && Nx(l.url)))
    ) {
      const v = d && f && Sx.read(f);
      v && m.set(d, v);
    }
    return l;
  },
  Ex = typeof XMLHttpRequest < "u",
  Cx =
    Ex &&
    function (o) {
      return new Promise(function (s, u) {
        const d = ip(o);
        let f = d.data;
        const m = bt.from(d.headers).normalize();
        let { responseType: g, onUploadProgress: v, onDownloadProgress: y } = d,
          w,
          h,
          A,
          F,
          j;
        function T() {
          F && F(),
            j && j(),
            d.cancelToken && d.cancelToken.unsubscribe(w),
            d.signal && d.signal.removeEventListener("abort", w);
        }
        let R = new XMLHttpRequest();
        R.open(d.method.toUpperCase(), d.url, !0), (R.timeout = d.timeout);
        function D() {
          if (!R) return;
          const J = bt.from(
              "getAllResponseHeaders" in R && R.getAllResponseHeaders()
            ),
            O = {
              data:
                !g || g === "text" || g === "json"
                  ? R.responseText
                  : R.response,
              status: R.status,
              statusText: R.statusText,
              headers: J,
              config: o,
              request: R,
            };
          lp(
            function (le) {
              s(le), T();
            },
            function (le) {
              u(le), T();
            },
            O
          ),
            (R = null);
        }
        "onloadend" in R
          ? (R.onloadend = D)
          : (R.onreadystatechange = function () {
              !R ||
                R.readyState !== 4 ||
                (R.status === 0 &&
                  !(R.responseURL && R.responseURL.indexOf("file:") === 0)) ||
                setTimeout(D);
            }),
          (R.onabort = function () {
            R &&
              (u(new ge("Request aborted", ge.ECONNABORTED, o, R)), (R = null));
          }),
          (R.onerror = function (U) {
            const O = U && U.message ? U.message : "Network Error",
              Q = new ge(O, ge.ERR_NETWORK, o, R);
            (Q.event = U || null), u(Q), (R = null);
          }),
          (R.ontimeout = function () {
            let U = d.timeout
              ? "timeout of " + d.timeout + "ms exceeded"
              : "timeout exceeded";
            const O = d.transitional || rp;
            d.timeoutErrorMessage && (U = d.timeoutErrorMessage),
              u(
                new ge(
                  U,
                  O.clarifyTimeoutError ? ge.ETIMEDOUT : ge.ECONNABORTED,
                  o,
                  R
                )
              ),
              (R = null);
          }),
          f === void 0 && m.setContentType(null),
          "setRequestHeader" in R &&
            _.forEach(m.toJSON(), function (U, O) {
              R.setRequestHeader(O, U);
            }),
          _.isUndefined(d.withCredentials) ||
            (R.withCredentials = !!d.withCredentials),
          g && g !== "json" && (R.responseType = d.responseType),
          y && (([A, j] = pl(y, !0)), R.addEventListener("progress", A)),
          v &&
            R.upload &&
            (([h, F] = pl(v)),
            R.upload.addEventListener("progress", h),
            R.upload.addEventListener("loadend", F)),
          (d.cancelToken || d.signal) &&
            ((w = (J) => {
              R &&
                (u(!J || J.type ? new Wr(null, o, R) : J),
                R.abort(),
                (R = null));
            }),
            d.cancelToken && d.cancelToken.subscribe(w),
            d.signal &&
              (d.signal.aborted ? w() : d.signal.addEventListener("abort", w)));
        const G = vx(d.url);
        if (G && ct.protocols.indexOf(G) === -1) {
          u(new ge("Unsupported protocol " + G + ":", ge.ERR_BAD_REQUEST, o));
          return;
        }
        R.send(f || null);
      });
    },
  _x = (o, l) => {
    const { length: s } = (o = o ? o.filter(Boolean) : []);
    if (l || s) {
      let u = new AbortController(),
        d;
      const f = function (y) {
        if (!d) {
          (d = !0), g();
          const w = y instanceof Error ? y : this.reason;
          u.abort(
            w instanceof ge ? w : new Wr(w instanceof Error ? w.message : w)
          );
        }
      };
      let m =
        l &&
        setTimeout(() => {
          (m = null), f(new ge(`timeout ${l} of ms exceeded`, ge.ETIMEDOUT));
        }, l);
      const g = () => {
        o &&
          (m && clearTimeout(m),
          (m = null),
          o.forEach((y) => {
            y.unsubscribe
              ? y.unsubscribe(f)
              : y.removeEventListener("abort", f);
          }),
          (o = null));
      };
      o.forEach((y) => y.addEventListener("abort", f));
      const { signal: v } = u;
      return (v.unsubscribe = () => _.asap(g)), v;
    }
  },
  Rx = function* (o, l) {
    let s = o.byteLength;
    if (s < l) {
      yield o;
      return;
    }
    let u = 0,
      d;
    for (; u < s; ) (d = u + l), yield o.slice(u, d), (u = d);
  },
  Ax = async function* (o, l) {
    for await (const s of Px(o)) yield* Rx(s, l);
  },
  Px = async function* (o) {
    if (o[Symbol.asyncIterator]) {
      yield* o;
      return;
    }
    const l = o.getReader();
    try {
      for (;;) {
        const { done: s, value: u } = await l.read();
        if (s) break;
        yield u;
      }
    } finally {
      await l.cancel();
    }
  },
  Jd = (o, l, s, u) => {
    const d = Ax(o, l);
    let f = 0,
      m,
      g = (v) => {
        m || ((m = !0), u && u(v));
      };
    return new ReadableStream(
      {
        async pull(v) {
          try {
            const { done: y, value: w } = await d.next();
            if (y) {
              g(), v.close();
              return;
            }
            let h = w.byteLength;
            if (s) {
              let A = (f += h);
              s(A);
            }
            v.enqueue(new Uint8Array(w));
          } catch (y) {
            throw (g(y), y);
          }
        },
        cancel(v) {
          return g(v), d.return();
        },
      },
      { highWaterMark: 2 }
    );
  },
  Zd = 64 * 1024,
  { isFunction: ll } = _,
  Tx = (({ Request: o, Response: l }) => ({ Request: o, Response: l }))(
    _.global
  ),
  { ReadableStream: Kd, TextEncoder: Xd } = _.global,
  ef = (o, ...l) => {
    try {
      return !!o(...l);
    } catch {
      return !1;
    }
  },
  Ox = (o) => {
    o = _.merge.call({ skipUndefined: !0 }, Tx, o);
    const { fetch: l, Request: s, Response: u } = o,
      d = l ? ll(l) : typeof fetch == "function",
      f = ll(s),
      m = ll(u);
    if (!d) return !1;
    const g = d && ll(Kd),
      v =
        d &&
        (typeof Xd == "function"
          ? (
              (j) => (T) =>
                j.encode(T)
            )(new Xd())
          : async (j) => new Uint8Array(await new s(j).arrayBuffer())),
      y =
        f &&
        g &&
        ef(() => {
          let j = !1;
          const T = new s(ct.origin, {
            body: new Kd(),
            method: "POST",
            get duplex() {
              return (j = !0), "half";
            },
          }).headers.has("Content-Type");
          return j && !T;
        }),
      w = m && g && ef(() => _.isReadableStream(new u("").body)),
      h = { stream: w && ((j) => j.body) };
    d &&
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((j) => {
        !h[j] &&
          (h[j] = (T, R) => {
            let D = T && T[j];
            if (D) return D.call(T);
            throw new ge(
              `Response type '${j}' is not supported`,
              ge.ERR_NOT_SUPPORT,
              R
            );
          });
      });
    const A = async (j) => {
        if (j == null) return 0;
        if (_.isBlob(j)) return j.size;
        if (_.isSpecCompliantForm(j))
          return (
            await new s(ct.origin, { method: "POST", body: j }).arrayBuffer()
          ).byteLength;
        if (_.isArrayBufferView(j) || _.isArrayBuffer(j)) return j.byteLength;
        if ((_.isURLSearchParams(j) && (j = j + ""), _.isString(j)))
          return (await v(j)).byteLength;
      },
      F = async (j, T) => {
        const R = _.toFiniteNumber(j.getContentLength());
        return R ?? A(T);
      };
    return async (j) => {
      let {
          url: T,
          method: R,
          data: D,
          signal: G,
          cancelToken: J,
          timeout: U,
          onDownloadProgress: O,
          onUploadProgress: Q,
          responseType: le,
          headers: Y,
          withCredentials: _e = "same-origin",
          fetchOptions: He,
        } = ip(j),
        Xe = l || fetch;
      le = le ? (le + "").toLowerCase() : "text";
      let Re = _x([G, J && J.toAbortSignal()], U),
        be = null;
      const Ce =
        Re &&
        Re.unsubscribe &&
        (() => {
          Re.unsubscribe();
        });
      let Ae;
      try {
        if (
          Q &&
          y &&
          R !== "get" &&
          R !== "head" &&
          (Ae = await F(Y, D)) !== 0
        ) {
          let S = new s(T, { method: "POST", body: D, duplex: "half" }),
            I;
          if (
            (_.isFormData(D) &&
              (I = S.headers.get("content-type")) &&
              Y.setContentType(I),
            S.body)
          ) {
            const [V, q] = qd(Ae, pl(Gd(Q)));
            D = Jd(S.body, Zd, V, q);
          }
        }
        _.isString(_e) || (_e = _e ? "include" : "omit");
        const oe = f && "credentials" in s.prototype,
          fe = {
            ...He,
            signal: Re,
            method: R.toUpperCase(),
            headers: Y.normalize().toJSON(),
            body: D,
            duplex: "half",
            credentials: oe ? _e : void 0,
          };
        be = f && new s(T, fe);
        let P = await (f ? Xe(be, He) : Xe(T, fe));
        const ne = w && (le === "stream" || le === "response");
        if (w && (O || (ne && Ce))) {
          const S = {};
          ["status", "statusText", "headers"].forEach((re) => {
            S[re] = P[re];
          });
          const I = _.toFiniteNumber(P.headers.get("content-length")),
            [V, q] = (O && qd(I, pl(Gd(O), !0))) || [];
          P = new u(
            Jd(P.body, Zd, V, () => {
              q && q(), Ce && Ce();
            }),
            S
          );
        }
        le = le || "text";
        let $ = await h[_.findKey(h, le) || "text"](P, j);
        return (
          !ne && Ce && Ce(),
          await new Promise((S, I) => {
            lp(S, I, {
              data: $,
              headers: bt.from(P.headers),
              status: P.status,
              statusText: P.statusText,
              config: j,
              request: be,
            });
          })
        );
      } catch (oe) {
        throw (
          (Ce && Ce(),
          oe && oe.name === "TypeError" && /Load failed|fetch/i.test(oe.message)
            ? Object.assign(new ge("Network Error", ge.ERR_NETWORK, j, be), {
                cause: oe.cause || oe,
              })
            : ge.from(oe, oe && oe.code, j, be))
        );
      }
    };
  },
  Ix = new Map(),
  cp = (o) => {
    let l = (o && o.env) || {};
    const { fetch: s, Request: u, Response: d } = l,
      f = [u, d, s];
    let m = f.length,
      g = m,
      v,
      y,
      w = Ix;
    for (; g--; )
      (v = f[g]),
        (y = w.get(v)),
        y === void 0 && w.set(v, (y = g ? new Map() : Ox(l))),
        (w = y);
    return y;
  };
cp();
const Vi = { http: Zy, xhr: Cx, fetch: { get: cp } };
_.forEach(Vi, (o, l) => {
  if (o) {
    try {
      Object.defineProperty(o, "name", { value: l });
    } catch {}
    Object.defineProperty(o, "adapterName", { value: l });
  }
});
const tf = (o) => `- ${o}`,
  zx = (o) => _.isFunction(o) || o === null || o === !1;
function Dx(o, l) {
  o = _.isArray(o) ? o : [o];
  const { length: s } = o;
  let u, d;
  const f = {};
  for (let m = 0; m < s; m++) {
    u = o[m];
    let g;
    if (
      ((d = u),
      !zx(u) && ((d = Vi[(g = String(u)).toLowerCase()]), d === void 0))
    )
      throw new ge(`Unknown adapter '${g}'`);
    if (d && (_.isFunction(d) || (d = d.get(l)))) break;
    f[g || "#" + m] = d;
  }
  if (!d) {
    const m = Object.entries(f).map(
      ([v, y]) =>
        `adapter ${v} ` +
        (y === !1
          ? "is not supported by the environment"
          : "is not available in the build")
    );
    let g = s
      ? m.length > 1
        ? `since :
` +
          m.map(tf).join(`
`)
        : " " + tf(m[0])
      : "as no adapter specified";
    throw new ge(
      "There is no suitable adapter to dispatch the request " + g,
      "ERR_NOT_SUPPORT"
    );
  }
  return d;
}
const up = { getAdapter: Dx, adapters: Vi };
function mi(o) {
  if (
    (o.cancelToken && o.cancelToken.throwIfRequested(),
    o.signal && o.signal.aborted)
  )
    throw new Wr(null, o);
}
function nf(o) {
  return (
    mi(o),
    (o.headers = bt.from(o.headers)),
    (o.data = pi.call(o, o.transformRequest)),
    ["post", "put", "patch"].indexOf(o.method) !== -1 &&
      o.headers.setContentType("application/x-www-form-urlencoded", !1),
    up
      .getAdapter(
        o.adapter || Vo.adapter,
        o
      )(o)
      .then(
        function (u) {
          return (
            mi(o),
            (u.data = pi.call(o, o.transformResponse, u)),
            (u.headers = bt.from(u.headers)),
            u
          );
        },
        function (u) {
          return (
            sp(u) ||
              (mi(o),
              u &&
                u.response &&
                ((u.response.data = pi.call(
                  o,
                  o.transformResponse,
                  u.response
                )),
                (u.response.headers = bt.from(u.response.headers)))),
            Promise.reject(u)
          );
        }
      )
  );
}
const dp = "1.13.2",
  Nl = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(
  (o, l) => {
    Nl[o] = function (u) {
      return typeof u === o || "a" + (l < 1 ? "n " : " ") + o;
    };
  }
);
const rf = {};
Nl.transitional = function (l, s, u) {
  function d(f, m) {
    return (
      "[Axios v" +
      dp +
      "] Transitional option '" +
      f +
      "'" +
      m +
      (u ? ". " + u : "")
    );
  }
  return (f, m, g) => {
    if (l === !1)
      throw new ge(
        d(m, " has been removed" + (s ? " in " + s : "")),
        ge.ERR_DEPRECATED
      );
    return (
      s &&
        !rf[m] &&
        ((rf[m] = !0),
        console.warn(
          d(
            m,
            " has been deprecated since v" +
              s +
              " and will be removed in the near future"
          )
        )),
      l ? l(f, m, g) : !0
    );
  };
};
Nl.spelling = function (l) {
  return (s, u) => (console.warn(`${u} is likely a misspelling of ${l}`), !0);
};
function Mx(o, l, s) {
  if (typeof o != "object")
    throw new ge("options must be an object", ge.ERR_BAD_OPTION_VALUE);
  const u = Object.keys(o);
  let d = u.length;
  for (; d-- > 0; ) {
    const f = u[d],
      m = l[f];
    if (m) {
      const g = o[f],
        v = g === void 0 || m(g, f, o);
      if (v !== !0)
        throw new ge("option " + f + " must be " + v, ge.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (s !== !0) throw new ge("Unknown option " + f, ge.ERR_BAD_OPTION);
  }
}
const cl = { assertOptions: Mx, validators: Nl },
  Xt = cl.validators;
let ir = class {
  constructor(l) {
    (this.defaults = l || {}),
      (this.interceptors = { request: new $d(), response: new $d() });
  }
  async request(l, s) {
    try {
      return await this._request(l, s);
    } catch (u) {
      if (u instanceof Error) {
        let d = {};
        Error.captureStackTrace
          ? Error.captureStackTrace(d)
          : (d = new Error());
        const f = d.stack ? d.stack.replace(/^.+\n/, "") : "";
        try {
          u.stack
            ? f &&
              !String(u.stack).endsWith(f.replace(/^.+\n.+\n/, "")) &&
              (u.stack +=
                `
` + f)
            : (u.stack = f);
        } catch {}
      }
      throw u;
    }
  }
  _request(l, s) {
    typeof l == "string" ? ((s = s || {}), (s.url = l)) : (s = l || {}),
      (s = cr(this.defaults, s));
    const { transitional: u, paramsSerializer: d, headers: f } = s;
    u !== void 0 &&
      cl.assertOptions(
        u,
        {
          silentJSONParsing: Xt.transitional(Xt.boolean),
          forcedJSONParsing: Xt.transitional(Xt.boolean),
          clarifyTimeoutError: Xt.transitional(Xt.boolean),
        },
        !1
      ),
      d != null &&
        (_.isFunction(d)
          ? (s.paramsSerializer = { serialize: d })
          : cl.assertOptions(
              d,
              { encode: Xt.function, serialize: Xt.function },
              !0
            )),
      s.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (s.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (s.allowAbsoluteUrls = !0)),
      cl.assertOptions(
        s,
        {
          baseUrl: Xt.spelling("baseURL"),
          withXsrfToken: Xt.spelling("withXSRFToken"),
        },
        !0
      ),
      (s.method = (s.method || this.defaults.method || "get").toLowerCase());
    let m = f && _.merge(f.common, f[s.method]);
    f &&
      _.forEach(
        ["delete", "get", "head", "post", "put", "patch", "common"],
        (j) => {
          delete f[j];
        }
      ),
      (s.headers = bt.concat(m, f));
    const g = [];
    let v = !0;
    this.interceptors.request.forEach(function (T) {
      (typeof T.runWhen == "function" && T.runWhen(s) === !1) ||
        ((v = v && T.synchronous), g.unshift(T.fulfilled, T.rejected));
    });
    const y = [];
    this.interceptors.response.forEach(function (T) {
      y.push(T.fulfilled, T.rejected);
    });
    let w,
      h = 0,
      A;
    if (!v) {
      const j = [nf.bind(this), void 0];
      for (
        j.unshift(...g), j.push(...y), A = j.length, w = Promise.resolve(s);
        h < A;

      )
        w = w.then(j[h++], j[h++]);
      return w;
    }
    A = g.length;
    let F = s;
    for (; h < A; ) {
      const j = g[h++],
        T = g[h++];
      try {
        F = j(F);
      } catch (R) {
        T.call(this, R);
        break;
      }
    }
    try {
      w = nf.call(this, F);
    } catch (j) {
      return Promise.reject(j);
    }
    for (h = 0, A = y.length; h < A; ) w = w.then(y[h++], y[h++]);
    return w;
  }
  getUri(l) {
    l = cr(this.defaults, l);
    const s = ap(l.baseURL, l.url, l.allowAbsoluteUrls);
    return np(s, l.params, l.paramsSerializer);
  }
};
_.forEach(["delete", "get", "head", "options"], function (l) {
  ir.prototype[l] = function (s, u) {
    return this.request(
      cr(u || {}, { method: l, url: s, data: (u || {}).data })
    );
  };
});
_.forEach(["post", "put", "patch"], function (l) {
  function s(u) {
    return function (f, m, g) {
      return this.request(
        cr(g || {}, {
          method: l,
          headers: u ? { "Content-Type": "multipart/form-data" } : {},
          url: f,
          data: m,
        })
      );
    };
  }
  (ir.prototype[l] = s()), (ir.prototype[l + "Form"] = s(!0));
});
let Lx = class fp {
  constructor(l) {
    if (typeof l != "function")
      throw new TypeError("executor must be a function.");
    let s;
    this.promise = new Promise(function (f) {
      s = f;
    });
    const u = this;
    this.promise.then((d) => {
      if (!u._listeners) return;
      let f = u._listeners.length;
      for (; f-- > 0; ) u._listeners[f](d);
      u._listeners = null;
    }),
      (this.promise.then = (d) => {
        let f;
        const m = new Promise((g) => {
          u.subscribe(g), (f = g);
        }).then(d);
        return (
          (m.cancel = function () {
            u.unsubscribe(f);
          }),
          m
        );
      }),
      l(function (f, m, g) {
        u.reason || ((u.reason = new Wr(f, m, g)), s(u.reason));
      });
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(l) {
    if (this.reason) {
      l(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(l) : (this._listeners = [l]);
  }
  unsubscribe(l) {
    if (!this._listeners) return;
    const s = this._listeners.indexOf(l);
    s !== -1 && this._listeners.splice(s, 1);
  }
  toAbortSignal() {
    const l = new AbortController(),
      s = (u) => {
        l.abort(u);
      };
    return (
      this.subscribe(s),
      (l.signal.unsubscribe = () => this.unsubscribe(s)),
      l.signal
    );
  }
  static source() {
    let l;
    return {
      token: new fp(function (d) {
        l = d;
      }),
      cancel: l,
    };
  }
};
function Fx(o) {
  return function (s) {
    return o.apply(null, s);
  };
}
function Bx(o) {
  return _.isObject(o) && o.isAxiosError === !0;
}
const ki = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};
Object.entries(ki).forEach(([o, l]) => {
  ki[l] = o;
});
function pp(o) {
  const l = new ir(o),
    s = Wf(ir.prototype.request, l);
  return (
    _.extend(s, ir.prototype, l, { allOwnKeys: !0 }),
    _.extend(s, l, null, { allOwnKeys: !0 }),
    (s.create = function (d) {
      return pp(cr(o, d));
    }),
    s
  );
}
const je = pp(Vo);
je.Axios = ir;
je.CanceledError = Wr;
je.CancelToken = Lx;
je.isCancel = sp;
je.VERSION = dp;
je.toFormData = bl;
je.AxiosError = ge;
je.Cancel = je.CanceledError;
je.all = function (l) {
  return Promise.all(l);
};
je.spread = Fx;
je.isAxiosError = Bx;
je.mergeConfig = cr;
je.AxiosHeaders = bt;
je.formToJSON = (o) => op(_.isHTMLForm(o) ? new FormData(o) : o);
je.getAdapter = up.getAdapter;
je.HttpStatusCode = ki;
je.default = je;
const {
  Axios: sv,
  AxiosError: lv,
  CanceledError: av,
  isCancel: iv,
  CancelToken: cv,
  VERSION: uv,
  all: dv,
  Cancel: fv,
  isAxiosError: pv,
  spread: mv,
  toFormData: hv,
  AxiosHeaders: gv,
  HttpStatusCode: yv,
  formToJSON: xv,
  getAdapter: vv,
  mergeConfig: wv,
} = je;
function Ux({
  isLoggedIn: o,
  onNavigate: l,
  cart: s,
  addToCart: u,
  removeFromCart: d,
  clearCart: f,
}) {
  const [m, g] = z.useState(""),
    [v, y] = z.useState("all"),
    [w, h] = z.useState([]),
    [A, F] = z.useState(null);
  z.useEffect(() => {
    (async () => {
      try {
        const Q = await je.get(
          "https://bookvanalibb.free.nf/backend/get_books.php"
        );
        Q.data.success
          ? h(Q.data.books)
          : console.error("Սխալ՝ գրքերը ստանալիս");
      } catch (Q) {
        console.error("Սերվերի սխալ:", Q);
      }
    })();
  }, []);
  const j = [
      { value: "all", label: "Բոլորը" },
      ...w.map((O) => ({ value: String(O.genre), label: O.genre })),
    ],
    T = w.map((O) => ({ ...O, category: uy.find((Q) => Q.name === O.genre) })),
    R = T.filter((O) => {
      const Q =
          O.title.toLowerCase().includes(m.toLowerCase()) ||
          O.author.toLowerCase().includes(m.toLowerCase()),
        le = v === "all" || String(O.genre) === v;
      return Q && le;
    }),
    D = localStorage.getItem("user_id"),
    G = async (O, Q) => {
      if (
        Q === "physical" &&
        (!O.copies_available || O.copies_available === 0)
      ) {
        ve.error("Ներողություն, ֆիզիկական օրինակները անհասանելի են");
        return;
      }
      if ((F(null), !D)) {
        ve.error("Խնդրում ենք մուտք գործել, որպեսզի ավելացնեք զամբյուղում"),
          l("auth");
        return;
      }
      try {
        const Y = (
          await je.post(
            "https://bookvanalibb.free.nf/backend/cart.php",
            { book_id: O.id, type: Q, user_id: D },
            { headers: { "Content-Type": "application/json" } }
          )
        ).data;
        Y.status === "success"
          ? (ve.success(Y.message), l("cart"))
          : ve.error(Y.message);
      } catch (le) {
        console.error(le), ve.error("Գիրքը արդեն զամբյուղում է։");
      }
    },
    J = (O) => {
      if (O.bucket_url)
        try {
          window.open(O.bucket_url, "_blank", "noopener,noreferrer")
            ? ve.success(`Opening "${O.title}" PDF in new tab`)
            : ve.error("Please allow popups to view PDFs");
        } catch {
          ve.error("Error opening PDF. Please check your browser settings.");
        }
      else ve.error("PDF link not available for this book");
    },
    U = () => {
      l("cart");
    };
  return c.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12",
    children: [
      c.jsxs("div", {
        className: "mb-12",
        children: [
          c.jsxs("div", {
            className: "text-center mb-8",
            children: [
              c.jsx("h1", {
                className: "text-4xl mb-4 text-gray-800",
                children: "Գրքերի ցանկ",
              }),
              c.jsx("div", {
                className:
                  "w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-4",
              }),
              c.jsx("p", {
                className: "text-lg text-gray-600",
                children: "Բացահայտեք գիտելիքի աշխարհը",
              }),
            ],
          }),
          s.length > 0 &&
            c.jsx("div", {
              className:
                "bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 p-6 mb-8 -mx-4 sm:-mx-6 lg:-mx-8",
              children: c.jsxs("div", {
                className:
                  "flex items-center justify-between max-w-4xl mx-auto px-4",
                children: [
                  c.jsxs("div", {
                    className: "flex items-center gap-4 text-white",
                    children: [
                      c.jsx("div", {
                        className:
                          "w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30",
                        children: c.jsx(lr, { className: "w-6 h-6" }),
                      }),
                      c.jsxs("div", {
                        children: [
                          c.jsxs("p", {
                            className: "text-lg",
                            children: ["Զամբյուղում ", s.length, " գիրք"],
                          }),
                          c.jsxs("p", {
                            className: "text-sm text-orange-100",
                            children: [
                              s.filter((O) => O.type === "pdf").length,
                              " PDF •",
                              " ",
                              s.filter((O) => O.type === "physical").length,
                              " ",
                              "Ֆիզիկական",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  c.jsx("button", {
                    onClick: U,
                    className:
                      "px-6 py-3 bg-white text-orange-600 hover:bg-orange-50 transition-all",
                    children: "Տեսնել զամբյուղը",
                  }),
                ],
              }),
            }),
        ],
      }),
      c.jsxs("div", {
        className: "mb-10 space-y-6",
        children: [
          c.jsxs("div", {
            className: "relative max-w-2xl mx-auto",
            children: [
              c.jsx(Jh, {
                className:
                  "absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400",
              }),
              c.jsx("input", {
                type: "text",
                placeholder: "Փնտրել գիրք կամ հեղինակ...",
                value: m,
                onChange: (O) => g(O.target.value),
                className:
                  "w-full pl-14 pr-6 py-4 bg-white border-2 border-gray-200 focus:outline-none focus:border-orange-500 transition-all text-lg",
              }),
            ],
          }),
          c.jsx("div", {
            className: "flex justify-center",
            children: c.jsx("div", {
              className:
                "inline-flex gap-2 overflow-x-auto pb-2 px-4 border-b-2 border-gray-200",
              children: j.map((O) =>
                c.jsx(
                  "button",
                  {
                    onClick: () => y(O.value),
                    className: `px-6 py-2 whitespace-nowrap transition-all border-2 ${
                      v === O.value
                        ? "bg-gradient-to-r from-orange-600 to-amber-500 text-white border-orange-600"
                        : "bg-white text-gray-700 hover:bg-orange-50 border-gray-200 hover:border-orange-300"
                    }`,
                    children: O.label,
                  },
                  O.value
                )
              ),
            }),
          }),
        ],
      }),
      c.jsx("div", {
        className:
          "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8",
        children: R.map((O, Q) =>
          c.jsxs(
            "div",
            {
              className:
                "group bg-white border-2 border-gray-200 hover:border-orange-300 transition-all overflow-hidden hover:shadow-lg",
              children: [
                c.jsxs("div", {
                  onClick: () => F(O),
                  className:
                    "relative aspect-[3/4] bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 overflow-hidden cursor-pointer",
                  children: [
                    c.jsx(dl, {
                      src:
                        O.cover_image ||
                        "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
                      alt: O.title,
                      className:
                        "w-full h-full object-cover transition-transform group-hover:scale-110",
                    }),
                    c.jsxs("div", {
                      className: "absolute top-2 right-2 flex flex-col gap-1",
                      children: [
                        (O.availability === "pdf" ||
                          O.availability === "both") &&
                          c.jsxs("div", {
                            className:
                              "px-2 py-1 bg-orange-500 text-white rounded-full flex items-center gap-1 text-xs shadow-lg",
                            children: [
                              c.jsx(Oo, { className: "w-3 h-3" }),
                              "PDF",
                            ],
                          }),
                        (O.availability === "physical" ||
                          O.availability === "both") &&
                          c.jsxs("div", {
                            className:
                              "px-2 py-1 bg-amber-500 text-white rounded-full flex items-center gap-1 text-xs shadow-lg",
                            children: [
                              c.jsx(pn, { className: "w-3 h-3" }),
                              O.copies_available,
                              "/",
                              O.total_copies,
                            ],
                          }),
                      ],
                    }),
                    s.some((le) => le.book.id === O.id) &&
                      c.jsx("div", {
                        className: "absolute top-2 left-2",
                        children: c.jsxs("div", {
                          className:
                            "px-2 py-1 bg-green-500 text-white rounded-full flex items-center gap-1 text-xs shadow-lg",
                          children: [
                            c.jsx(lr, { className: "w-3 h-3" }),
                            s.filter((le) => le.book.id === O.id).length,
                          ],
                        }),
                      }),
                  ],
                }),
                c.jsxs("div", {
                  className: "p-6",
                  children: [
                    c.jsx("h3", {
                      onClick: () => F(O),
                      className:
                        "text-base mb-2 text-gray-800 line-clamp-2 cursor-pointer hover:text-orange-600 transition-colors leading-snug",
                      children: O.title,
                    }),
                    c.jsx("p", {
                      className: "text-sm text-gray-600 mb-2",
                      children: O.author,
                    }),
                    c.jsx("p", {
                      className: "text-xs text-orange-600 mb-1",
                      children: O.category?.name,
                    }),
                    c.jsxs("p", {
                      className: "text-xs text-gray-500 mb-4",
                      children: [
                        new Date(O.published_at).getFullYear(),
                        " • ",
                        O.language,
                      ],
                    }),
                    c.jsxs("div", {
                      className: "mb-4 space-y-2 border-t border-gray-200 pt-4",
                      children: [
                        (O.availability === "pdf" ||
                          O.availability === "both") &&
                          c.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              c.jsx(Oo, {
                                className: "w-4 h-4 text-orange-600",
                              }),
                              c.jsx("p", {
                                className: "text-xs text-gray-700",
                                children: "PDF հասանելի է",
                              }),
                            ],
                          }),
                        (O.availability === "physical" ||
                          O.availability === "both") &&
                          c.jsxs("div", {
                            children: [
                              c.jsxs("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  c.jsx(pn, {
                                    className: "w-4 h-4 text-amber-600",
                                  }),
                                  c.jsxs("p", {
                                    className: "text-xs text-gray-700",
                                    children: [
                                      O.copies_available,
                                      "/",
                                      O.total_copies,
                                      " ֆիզիկական օրինակ",
                                    ],
                                  }),
                                ],
                              }),
                              O.physical_location &&
                                c.jsx("p", {
                                  className: "text-xs text-gray-500 pl-6 mt-1",
                                  children: O.physical_location,
                                }),
                            ],
                          }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "space-y-2",
                      children: [
                        c.jsxs("button", {
                          onClick: () => F(O),
                          className:
                            "w-full py-3 border-2 border-purple-600 text-purple-600 hover:bg-purple-50 transition-all text-sm flex items-center justify-center gap-2",
                          children: [
                            c.jsx(Mh, { className: "w-4 h-4" }),
                            "Դիտել մանրամասները",
                          ],
                        }),
                        (O.availability === "pdf" ||
                          O.availability === "both") &&
                          c.jsxs("button", {
                            onClick: () => J(O),
                            className:
                              "w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-md transition-all text-sm flex items-center justify-center gap-2",
                            children: [
                              c.jsx(Oo, { className: "w-4 h-4" }),
                              "Open PDF",
                            ],
                          }),
                        c.jsxs("div", {
                          className: "grid grid-cols-2 gap-2",
                          children: [
                            (O.availability === "pdf" ||
                              O.availability === "both") &&
                              c.jsxs("button", {
                                onClick: () => G(O, "pdf"),
                                className:
                                  "py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white hover:shadow-md transition-all text-xs flex items-center justify-center gap-1",
                                children: [
                                  c.jsx(lr, { className: "w-3 h-3" }),
                                  "Add PDF",
                                ],
                              }),
                            (O.availability === "physical" ||
                              O.availability === "both") &&
                              c.jsxs("button", {
                                onClick: () => G(O, "physical"),
                                disabled:
                                  !O.copies_available ||
                                  O.copies_available === 0,
                                className:
                                  "py-3 border-2 border-orange-500 text-orange-600 hover:bg-orange-50 transition-all text-xs flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed",
                                children: [
                                  c.jsx(lr, { className: "w-3 h-3" }),
                                  "Add Physical",
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            },
            O.id
          )
        ),
      }),
      R.length === 0 &&
        c.jsxs("div", {
          className: "text-center py-16",
          children: [
            c.jsx(pn, { className: "w-16 h-16 text-gray-300 mx-auto mb-4" }),
            c.jsx("p", {
              className: "text-gray-500",
              children: "Գրքեր չեն գտնվել",
            }),
          ],
        }),
      A &&
        c.jsx("div", {
          className:
            "fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4",
          children: c.jsx("div", {
            className:
              "w-full max-w-5xl bg-white border-4 border-orange-200 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto",
            children: c.jsxs("div", {
              className: "relative",
              children: [
                c.jsxs("div", {
                  className:
                    "sticky top-0 bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 p-6 flex justify-between items-center z-10",
                  children: [
                    c.jsx("h2", {
                      className: "text-2xl text-white",
                      children: "Գրքի մանրամասները",
                    }),
                    c.jsx("button", {
                      onClick: () => F(null),
                      className:
                        "text-white hover:text-orange-100 transition-colors",
                      children: c.jsx(_i, { className: "w-7 h-7" }),
                    }),
                  ],
                }),
                c.jsx("div", {
                  className: "p-8",
                  children: c.jsxs("div", {
                    className: "grid md:grid-cols-2 gap-10",
                    children: [
                      c.jsx("div", {
                        children: c.jsx("div", {
                          className:
                            "aspect-[3/4] bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-2 border-gray-200 overflow-hidden shadow-xl",
                          children: c.jsx(dl, {
                            src:
                              A.cover_image ||
                              "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
                            alt: A.title,
                            className: "w-full h-full object-cover",
                          }),
                        }),
                      }),
                      c.jsxs("div", {
                        children: [
                          c.jsx("h1", {
                            className:
                              "text-3xl mb-4 text-gray-800 leading-tight",
                            children: A.title,
                          }),
                          c.jsx("p", {
                            className: "text-xl text-gray-600 mb-6",
                            children: A.author,
                          }),
                          c.jsx("div", {
                            className: "mb-6",
                            children: c.jsx(pf, { rating: A.rating || 4.5 }),
                          }),
                          c.jsx("div", {
                            className: "mb-6 flex flex-wrap gap-2",
                            children: c.jsx("span", {
                              className:
                                "px-4 py-2 bg-orange-100 text-orange-700 text-sm border border-orange-200",
                              children: T.find((O) => O.id === A.id)?.category
                                ?.name,
                            }),
                          }),
                          A.description &&
                            c.jsxs("div", {
                              className: "mb-6 border-t border-gray-200 pt-6",
                              children: [
                                c.jsx("h3", {
                                  className: "text-lg text-gray-800 mb-3",
                                  children: "Նկարագրություն",
                                }),
                                c.jsx("p", {
                                  className:
                                    "text-base text-gray-600 leading-relaxed",
                                  children: A.description,
                                }),
                              ],
                            }),
                          c.jsxs("div", {
                            className:
                              "mb-6 space-y-3 border-t border-gray-200 pt-6",
                            children: [
                              c.jsxs("div", {
                                className: "flex justify-between text-base",
                                children: [
                                  c.jsx("span", {
                                    className: "text-gray-600",
                                    children: "Հրատարակման տարի՝",
                                  }),
                                  c.jsx("span", {
                                    className: "text-gray-800",
                                    children: A.published_at,
                                  }),
                                ],
                              }),
                              c.jsxs("div", {
                                className: "flex justify-between text-base",
                                children: [
                                  c.jsx("span", {
                                    className: "text-gray-600",
                                    children: "Լեզու՝",
                                  }),
                                  c.jsx("span", {
                                    className: "text-gray-800",
                                    children: A.language,
                                  }),
                                ],
                              }),
                              c.jsxs("div", {
                                className: "flex justify-between text-base",
                                children: [
                                  c.jsx("span", {
                                    className: "text-gray-600",
                                    children: "Փոխառության ժամկետ՝",
                                  }),
                                  c.jsx("span", {
                                    className: "text-gray-800",
                                    children: "14 օր",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          c.jsxs("div", {
                            className:
                              "mb-6 space-y-3 border-t border-gray-200 pt-6",
                            children: [
                              c.jsx("h3", {
                                className: "text-lg text-gray-800 mb-3",
                                children: "Հասանելիություն",
                              }),
                              (A.availability === "pdf" ||
                                A.availability === "both") &&
                                c.jsxs("div", {
                                  className:
                                    "p-4 bg-blue-50 border-l-4 border-blue-500",
                                  children: [
                                    c.jsxs("div", {
                                      className: "flex items-center gap-3 mb-2",
                                      children: [
                                        c.jsx(Oo, {
                                          className: "w-5 h-5 text-blue-600",
                                        }),
                                        c.jsx("span", {
                                          className: "text-base text-gray-700",
                                          children: "PDF ձևաչափ հասանելի է",
                                        }),
                                      ],
                                    }),
                                    c.jsx("p", {
                                      className: "text-sm text-gray-600 pl-8",
                                      children:
                                        'Click "Open PDF" to view in a new tab',
                                    }),
                                  ],
                                }),
                              (A.availability === "physical" ||
                                A.availability === "both") &&
                                c.jsxs("div", {
                                  className:
                                    "p-4 bg-amber-50 border-l-4 border-amber-500",
                                  children: [
                                    c.jsxs("div", {
                                      className: "flex items-center gap-3 mb-2",
                                      children: [
                                        c.jsx(pn, {
                                          className: "w-5 h-5 text-amber-600",
                                        }),
                                        c.jsxs("span", {
                                          className: "text-base text-gray-700",
                                          children: [
                                            "Ֆիզիկական օրինակ՝ ",
                                            A.copies_available,
                                            "/",
                                            A.total_copies,
                                            " հասանելի",
                                          ],
                                        }),
                                      ],
                                    }),
                                    A.physical_location &&
                                      c.jsx("p", {
                                        className: "text-sm text-gray-600 ml-8",
                                        children: A.physical_location,
                                      }),
                                  ],
                                }),
                            ],
                          }),
                          c.jsxs("div", {
                            className:
                              "space-y-3 pt-4 border-t border-gray-200",
                            children: [
                              (A.availability === "pdf" ||
                                A.availability === "both") &&
                                c.jsxs("button", {
                                  onClick: () => J(A),
                                  className:
                                    "w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-lg transition-all text-lg flex items-center justify-center gap-3",
                                  children: [
                                    c.jsx(Oo, { className: "w-5 h-5" }),
                                    "Open PDF",
                                  ],
                                }),
                              (A.availability === "pdf" ||
                                A.availability === "both") &&
                                c.jsxs("button", {
                                  onClick: () => G(A, "pdf"),
                                  className:
                                    "w-full py-4 bg-gradient-to-r from-orange-600 to-amber-500 text-white hover:shadow-lg transition-all text-lg flex items-center justify-center gap-3",
                                  children: [
                                    c.jsx(lr, { className: "w-5 h-5" }),
                                    "Ավելացնել PDF զամբյուղում",
                                  ],
                                }),
                              (A.availability === "physical" ||
                                A.availability === "both") &&
                                c.jsxs("button", {
                                  onClick: () => G(A, "physical"),
                                  disabled:
                                    !A.copies_available ||
                                    A.copies_available === 0,
                                  className:
                                    "w-full py-4 bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-50 transition-all text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed",
                                  children: [
                                    c.jsx(lr, { className: "w-5 h-5" }),
                                    "Ավելացնել ֆիզիկական զամբյուղում",
                                  ],
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
    ],
  });
}
function Hx({ onNavigate: o }) {
  const [l, s] = z.useState([]),
    [u, d] = z.useState(!0),
    f = localStorage.getItem("user_id"),
    m = async () => {
      try {
        d(!0);
        const y = await je.get(
          "https://bookvanalibb.free.nf/backend/cart.php",
          {
            params: { user_id: f },
            headers: { "Content-Type": "application/json" },
          }
        );
        if ((console.log("Loaded from DB:", y.data), y.data.success)) {
          const w = y.data.data.map((h) => ({
            book: h,
            type: h.type || "pdf",
          }));
          s(w);
        } else ve.info(y.data.message || "Զամբյուղը դատարկ է"), s([]);
      } catch (y) {
        console.error("Սերվերի սխալ:", y),
          ve.error("Չհաջողվեց բեռնել զամբյուղը");
      } finally {
        d(!1);
      }
    };
  z.useEffect(() => {
    m();
  }, []);
  const g = async (y) => {
      try {
        await je.delete("https://bookvanalibb.free.nf/backend/cart.php", {
          data: { cart_id: y },
        }),
          s((w) => w.filter((h) => h.book.cart_id !== y)),
          ve.success("Գիրքը հեռացվեց զամբյուղից");
      } catch (w) {
        console.error("Delete error:", w), ve.error("Չհաջողվեց հեռացնել գիրքը");
      }
    },
    v = async () => {
      if (l.length === 0) {
        ve.info("Զամբյուղը դատարկ է");
        return;
      }
      try {
        const w = await (
          await fetch(
            "https://bookvanalibb.free.nf/backend/reserve_books.php",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                user_id: f,
                items: l.map((h) => ({ book_id: h.book.id })),
              }),
            }
          )
        ).json();
        w.success
          ? (ve.success("Գրքերը հաջողությամբ ամրագրվեցին 📚"), s([]))
          : ve.error(w.message || "Սխալ է տեղի ունեցել։");
      } catch (y) {
        console.error("Fetch Error:", y),
          ve.error("Չհաջողվեց կապվել սերվերի հետ։");
      }
    };
  return c.jsxs("div", {
    className: "max-w-5xl mx-auto p-6",
    children: [
      c.jsxs("h1", {
        className: "text-2xl font-bold mb-6 flex items-center gap-2",
        children: [
          c.jsx(lr, { className: "w-6 h-6 text-orange-500" }),
          "Զամբյուղ",
        ],
      }),
      l.length === 0
        ? c.jsx("div", {
            className: "text-center text-gray-500 py-10",
            children: c.jsx("p", { children: "Զամբյուղը դատարկ է 📭" }),
          })
        : c.jsx("div", {
            className: "grid md:grid-cols-2 gap-6",
            children: l.map((y, w) =>
              c.jsxs(
                "div",
                {
                  className:
                    "flex gap-4 p-4 border rounded-xl shadow-sm hover:shadow-md transition-all bg-white",
                  children: [
                    c.jsx("img", {
                      src: y.book.cover_image.startsWith("http")
                        ? y.book.cover_image
                        : `https://bookvanalibb.free.nf/${y.book.cover_image}`,
                      alt: y.book.title,
                      className: "w-24 h-32 object-cover rounded-md",
                    }),
                    c.jsxs("div", {
                      className: "flex-1",
                      children: [
                        c.jsx("h2", {
                          className: "font-semibold text-lg",
                          children: y.book.title,
                        }),
                        c.jsx("p", {
                          className: "text-sm text-gray-500",
                          children: y.book.author,
                        }),
                        c.jsxs("p", {
                          className: "text-sm mt-1 text-gray-600",
                          children: [
                            "Տիպ՝",
                            " ",
                            c.jsx("span", {
                              className: "font-medium text-orange-600",
                              children:
                                y.type === "pdf"
                                  ? "Էլ․ գիրք"
                                  : "Ֆիզիկական օրինակ",
                            }),
                          ],
                        }),
                        c.jsxs("button", {
                          onClick: () => g(y.book.cart_id),
                          className:
                            "mt-3 flex items-center gap-1 text-sm text-red-600 hover:text-red-800",
                          children: [
                            c.jsx(_i, { className: "w-4 h-4" }),
                            " Հեռացնել",
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                w
              )
            ),
          }),
      l.length > 0 &&
        c.jsx("div", {
          className: "mt-8 text-right",
          children: c.jsx("button", {
            onClick: v,
            className:
              "px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-white rounded-xl shadow-md hover:shadow-lg transition-all",
            children: "Ամրագրել հիմա",
          }),
        }),
    ],
  });
}
const Sl = "/assets/4e7d0f5c142a05a7ffde34c0b08a11fe94f49435-C7AN9kT_.png";
function Vx() {
  const o = [
      {
        icon: pn,
        title: "Գիտելիք",
        description:
          "Մենք հավատում ենք, որ գիտելիքը պետք է հասանելի լինի բոլորին",
        color: "from-orange-500 to-amber-500",
      },
      {
        icon: zh,
        title: "Սեր դեպի ընթերցանություն",
        description:
          "Մենք ոգեշնչում ենք մարդկանց սիրել գրքերը և ընթերցանությունը",
        color: "from-amber-500 to-yellow-500",
      },
      {
        icon: ff,
        title: "Համայնք",
        description: "Ստեղծում ենք ընթերցողների ակտիվ և աջակցող համայնք",
        color: "from-yellow-500 to-orange-500",
      },
    ],
    l = [
      {
        name: "Լիլիթ Պողոսյան",
        role: "Հիմնադիր և տնօրեն",
        description: "ՀԱՊՀ համակարգչային ճարտարագիտության ուսանող",
        icon: cf,
      },
      {
        name: "Անի Գրիգորյան",
        role: "Գրադարանային ծառայությունների ղեկավար",
        description: "Գրադարանային համակարգերի մասնագետ",
        icon: pn,
      },
      {
        name: "Դավիթ Հովհաննիսյան",
        role: "Տեխնոլոգիական տնօրեն",
        description: "Թվային լուծումների մասնագետ",
        icon: Fh,
      },
    ];
  return c.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12",
    children: [
      c.jsxs("div", {
        className: "mb-20 text-center",
        children: [
          c.jsx("div", {
            className:
              "w-40 h-40 mx-auto mb-8 rounded-full overflow-hidden border-4 border-orange-300 shadow-xl",
            children: c.jsx("img", {
              src: Sl,
              alt: "Bookvana",
              className: "w-full h-full object-cover",
            }),
          }),
          c.jsx("h1", {
            className:
              "text-3xl mb-6 bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent",
            children: "Մեր մասին",
          }),
          c.jsx("div", {
            className:
              "w-16 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto mb-6",
          }),
          c.jsx("p", {
            className:
              "text-2l text-gray-600 max-w-3xl mx-auto leading-relaxed",
            children:
              "Ինչպես արևը լուսավորում է աշխարհը, այնպես էլ գիտելիքը պետք է լուսավորի մարդկության ճանապարհը",
          }),
        ],
      }),
      c.jsxs("div", {
        className: "grid md:grid-cols-2 gap-10 mb-20",
        children: [
          c.jsxs("div", {
            className: "bg-white border-2 border-gray-200 p-10",
            children: [
              c.jsx("div", {
                className:
                  "w-20 h-20 mb-6 bg-gradient-to-r from-orange-600 to-amber-500 flex items-center justify-center",
                children: c.jsx(t0, { className: "w-10 h-10 text-white" }),
              }),
              c.jsx("h3", {
                className: "text-2xl mb-5 text-gray-800",
                children: "Մեր առաքելությունը",
              }),
              c.jsx("p", {
                className: "text-lg text-gray-600 leading-relaxed",
                children:
                  "Bookvana-ի առաքելությունն է դարձնել գիտելիքը հասանելի յուրաքանչյուրին՝ անկախ տեղից և ժամանակից։ Մենք ստեղծում ենք թվային գրադարան, որը միավորում է հայկական և համաշխարհային գրականությունը մեկ հարմար հարթակում։",
              }),
            ],
          }),
          c.jsxs("div", {
            className: "bg-white border-2 border-gray-200 p-10",
            children: [
              c.jsx("div", {
                className:
                  "w-20 h-20 mb-6 bg-gradient-to-r from-amber-500 to-yellow-500 flex items-center justify-center",
                children: c.jsx(pn, { className: "w-10 h-10 text-white" }),
              }),
              c.jsx("h3", {
                className: "text-2xl mb-5 text-gray-800",
                children: "Մեր տեսլականը",
              }),
              c.jsx("p", {
                className: "text-lg text-gray-600 leading-relaxed",
                children:
                  "Մենք երազում ենք դառնալ Հայաստանի առաջատար թվային գրադարանը, որտեղ յուրաքանչյուր ուսանող, ուսուցիչ և գիտելիքասեր կարող է գտնել իր անհրաժեշտ ռեսուրսները և զարգացնել իր հմտությունները։",
              }),
            ],
          }),
        ],
      }),
      c.jsx("div", {
        className: "bg-white rounded-2xl shadow-md p-8 md:p-12 mb-16",
        children: c.jsxs("div", {
          className: "max-w-3xl mx-auto text-center",
          children: [
            c.jsx("h2", {
              className: "mb-6 text-gray-800",
              children: "Մեր պատմությունը",
            }),
            c.jsxs("div", {
              className: "space-y-4 text-gray-700 leading-relaxed",
              children: [
                c.jsx("p", {
                  children:
                    "Bookvana-ն հիմնադրվել է 2024 թվականին Հայաստանի ազգային պոլիտեխնիկական համալսարանի (ՀԱՊՀ) համակարգչային ճարտարագիտության ուսանող Լիլիթ Պողոսյանի կողմից՝ նպատակ ունենալով ժամանակակից և հարմար գրադարանային համակարգ ստեղծել հայ ուսանողների և գիտելիքասերների համար։",
                }),
                c.jsx("p", {
                  children:
                    "Մեր առաքելությունն է դարձնել գիտելիքը հասանելի բոլորի համար՝ օգտագործելով ժամանակակից տեխնոլոգի��ներ։ Ինչպես արևը լուսավորում է աշխարհը, այնպես էլ գիտելիքը պետք է լուսավորի մարդկության ճանապարհը։",
                }),
                c.jsx("p", {
                  children:
                    "Մեր հավաքածուն ներառում է իրական գրքեր՝ որոնց կազմերը ներկայացված են Unsplash-ի արժեքավոր լուսանկարների շնորհիվ։ Մենք առաջարկում ենք հայերեն, անգլերեն և ռուսերեն լեզուներով գրքերի լայն ընտրանի։",
                }),
              ],
            }),
          ],
        }),
      }),
      c.jsxs("div", {
        className: "mb-16",
        children: [
          c.jsx("h2", {
            className: "mb-8 text-gray-800 text-center",
            children: "Մեր արժեքները",
          }),
          c.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
            children: o.map((s, u) =>
              c.jsxs(
                "div",
                {
                  className:
                    "bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all hover:-translate-y-2",
                  children: [
                    c.jsx("div", {
                      className: `w-14 h-14 mb-4 bg-gradient-to-r ${s.color} rounded-full flex items-center justify-center`,
                      children: c.jsx(s.icon, {
                        className: "w-7 h-7 text-white",
                      }),
                    }),
                    c.jsx("h3", {
                      className: "mb-2 text-gray-800",
                      children: s.title,
                    }),
                    c.jsx("p", {
                      className: "text-sm text-gray-600",
                      children: s.description,
                    }),
                  ],
                },
                u
              )
            ),
          }),
        ],
      }),
      c.jsxs("div", {
        children: [
          c.jsx("h2", {
            className: "mb-8 text-gray-800 text-center",
            children: "Մեր թիմը",
          }),
          c.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
            children: l.map((s, u) =>
              c.jsxs(
                "div",
                {
                  className:
                    "bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-all",
                  children: [
                    c.jsx("div", {
                      className:
                        "w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center",
                      children: c.jsx(s.icon, {
                        className: "w-10 h-10 text-white",
                      }),
                    }),
                    c.jsx("h3", {
                      className: "mb-2 text-gray-800",
                      children: s.name,
                    }),
                    c.jsx("p", {
                      className: "text-sm text-orange-600 mb-2",
                      children: s.role,
                    }),
                    c.jsx("p", {
                      className: "text-sm text-gray-600",
                      children: s.description,
                    }),
                  ],
                },
                u
              )
            ),
          }),
        ],
      }),
    ],
  });
}
function Wx({ isLoggedIn: o, onNavigate: l, cart: s }) {
  const [u, d] = z.useState("all"),
    [f, m] = z.useState(null),
    [g, v] = z.useState(!0);
  z.useEffect(() => {
    const F = localStorage.getItem("user_id");
    F &&
      je
        .get("https://bookvanalibb.free.nf/backend/profile.php", {
          params: { user_id: F },
        })
        .then((j) => {
          j.data.success && m(j.data.data);
        })
        .finally(() => v(!1));
  }, []),
    z.useEffect(() => {
      o || l("auth");
    }, [o]);
  const h = {
      basic: { name: "Հիմնական", icon: ml, color: "from-gray-400 to-gray-500" },
      premium: {
        name: "Պրեմիում",
        icon: Ci,
        color: "from-purple-500 to-purple-600",
      },
      elite: { name: "Էլիտ", icon: Ei, color: "from-amber-400 to-yellow-500" },
    }["premium"],
    A = h.icon;
  return (
    dy.filter((F) => (u === "all" ? !0 : F.borrow_type === u)),
    g || !f
      ? c.jsx("div", {
          className: "py-16 text-center",
          children: c.jsx("p", {
            className: "text-gray-700",
            children: "Տվյալները բեռնվում են...",
          }),
        })
      : c.jsxs("div", {
          className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
          children: [
            c.jsxs("div", {
              className: "mb-8",
              children: [
                c.jsx("h1", {
                  className: "mb-2 text-gray-800",
                  children: "Իմ պրոֆիլը",
                }),
                c.jsx("p", {
                  className: "text-gray-600",
                  children: "Կառավարեք ձեր գրքերը և անդամակցությունը",
                }),
              ],
            }),
            c.jsxs("div", {
              className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8",
              children: [
                c.jsxs("div", {
                  className: "bg-white rounded-2xl shadow-md p-6",
                  children: [
                    c.jsx("h3", {
                      className: "mb-4 text-gray-800",
                      children: "Անձնական տվյալներ",
                    }),
                    c.jsxs("div", {
                      className: "flex items-center gap-4 mb-4",
                      children: [
                        c.jsx("div", {
                          className:
                            "w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center",
                          children: c.jsx(Do, {
                            className: "w-8 h-8 text-white",
                          }),
                        }),
                        c.jsxs("div", {
                          children: [
                            c.jsx("p", {
                              className: "text-gray-800",
                              children: f.name,
                            }),
                            c.jsxs("p", {
                              className: "text-sm text-gray-600",
                              children: ["Email: ", f.email],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: `bg-gradient-to-r ${h.color} rounded-2xl shadow-md p-6 text-white`,
                  children: [
                    c.jsx("h3", {
                      className: "mb-4",
                      children: "Ձեր անդամակցությունը",
                    }),
                    c.jsxs("div", {
                      className: "flex items-center gap-4 mb-4",
                      children: [
                        c.jsx("div", {
                          className:
                            "w-16 h-16 rounded-full bg-white/20 flex items-center justify-center",
                          children: c.jsx(A, { className: "w-8 h-8" }),
                        }),
                        c.jsxs("div", {
                          children: [
                            c.jsx("p", {
                              className: "text-xl",
                              children: h.name,
                            }),
                            c.jsx("p", {
                              className: "text-sm text-white/80",
                              children: "Անդամակցություն",
                            }),
                          ],
                        }),
                      ],
                    }),
                    c.jsx("button", {
                      onClick: () => l("membership"),
                      className:
                        "w-full py-2 bg-white/20 hover:bg-white/30 rounded-xl transition-all text-sm",
                      children: "Տեսնել պլանները",
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
  );
}
function $x({ onSelectPlan: o, onNavigate: l }) {
  const s = [
      {
        type: "basic",
        name: "Basic",
        nameArm: "Basic",
        price: 0,
        duration: "Free",
        icon: ml,
        color: "from-gray-400 to-gray-500",
        features: [
          "5 գիրք միաժամանակ վարձակալության համար",
          "Միայն PDF ֆորմատ",
          "14 օր վարձակալության ժամկետ",
          "1 անգամ երկարացման հնարավորություն",
          "Ստանդարտ աջակցություն էլ. փոստով",
          "Հասանելիություն հիմնական հավաքածուին",
        ],
      },
      {
        type: "premium",
        name: "Premium",
        nameArm: "Premium",
        price: 5e3,
        duration: "Monthly",
        icon: Ci,
        color: "from-purple-500 to-purple-600",
        features: [
          "20 գիրք միաժամանակ վարձակալության համար",
          "PDF և ֆիզիկական վերցնելու հնարավորություն",
          "14 օր վարձակալության ժամկետ",
          "3 անգամ անվճար երկարացում",
          "Առաջնային աջակցություն 24/7",
          "Նոր գրքերի նախազգուշացումներ",
          "Անվճար գրքի պահում 48 ժամ",
          "Հատուկ զեղչեր և առաջարկներ",
        ],
      },
      {
        type: "elite",
        name: "Elite",
        nameArm: "Elite",
        price: 2e5,
        duration: "5 years (one-time payment)",
        icon: Ei,
        color: "from-amber-400 to-yellow-500",
        features: [
          "Անսահմանափակ գրքեր միաժամանակ",
          "Բոլոր ձևաչափերը՝ PDF և ֆիզիկական",
          "30 օր վարձակալության ժամկետ",
          "Անսահմանափակ անվճար երկարացումներ",
          "VIP անհատական աջակցություն",
          "Էքսկլուզիվ հասանելիություն նոր գրքերին",
          "Անվճար տնային առաքում",
          "Անվճար գրքի պահում 7 օր",
          "5 տարի գործունեության ամբողջ ընթացքում",
        ],
      },
    ],
    [u, d] = z.useState({
      full_name: "",
      cart_number: "",
      verification: "",
      cvv: "",
    }),
    f = localStorage.getItem("user_id"),
    m = (g) => {
      if (!f) {
        ve.error("Խնդրում ենք մուտք գործել, որպեսզի ընտրեք պլանը"), l?.("auth");
        return;
      }
      o?.(g);
    };
  return c.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
    children: [
      c.jsxs("div", {
        className: "mb-16 text-center",
        children: [
          c.jsx("div", {
            className:
              "w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden shadow-2xl",
            children: c.jsx("img", {
              src: Sl,
              alt: "Bookvana",
              className: "w-full h-full object-cover",
            }),
          }),
          c.jsx("h1", {
            className:
              "mb-4 bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent",
            children: "Անդամակցություն",
          }),
          c.jsx("p", {
            className: "text-xl text-gray-600 max-w-3xl mx-auto",
            children:
              "Ընտրեք ձեզ համար հարմար պլանը և վայելեք գրքերի անսահմանափակ աշխարհը",
          }),
        ],
      }),
      c.jsxs("div", {
        className: "mb-16",
        children: [
          c.jsx("h2", {
            className: "mb-8 text-gray-800 text-center",
            children: "Անդամակցության պլաններ",
          }),
          c.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
            children: s.map((g) => {
              const v = g.icon;
              return c.jsxs(
                "div",
                {
                  className:
                    "relative bg-white rounded-2xl shadow-md overflow-hidden transition-all hover:shadow-xl hover:-translate-y-2",
                  children: [
                    c.jsxs("div", {
                      className: `p-6 bg-gradient-to-r ${g.color} text-white`,
                      children: [
                        c.jsx("div", {
                          className:
                            "w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center",
                          children: c.jsx(v, { className: "w-8 h-8" }),
                        }),
                        c.jsx("h3", {
                          className: "text-center mb-2",
                          children: g.nameArm,
                        }),
                        c.jsx("p", {
                          className: "text-center text-white/80 text-sm mb-4",
                          children: g.name,
                        }),
                        c.jsxs("div", {
                          className: "text-center",
                          children: [
                            c.jsx("span", {
                              className: "text-3xl",
                              children: g.price.toLocaleString("hy-AM"),
                            }),
                            c.jsx("span", {
                              className: "text-sm ml-1",
                              children: "֏",
                            }),
                            c.jsx("p", {
                              className: "text-sm text-white/80 mt-1",
                              children: g.duration,
                            }),
                          ],
                        }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "p-6",
                      children: [
                        c.jsx("ul", {
                          className: "space-y-3 mb-6",
                          children: g.features.map((y, w) =>
                            c.jsxs(
                              "li",
                              {
                                className:
                                  "flex items-start gap-2 text-sm text-gray-700",
                                children: [
                                  c.jsx(Fr, {
                                    className:
                                      "w-5 h-5 text-green-500 flex-shrink-0",
                                  }),
                                  c.jsx("span", { children: y }),
                                ],
                              },
                              w
                            )
                          ),
                        }),
                        c.jsx("button", {
                          onClick: () => m(g.type),
                          className: `w-full py-3 rounded-xl transition-all bg-gradient-to-r ${g.color} text-white hover:shadow-lg hover:scale-105`,
                          children:
                            g.price === 0 ? "Սկսել անվճար" : "Ընտրել պլանը",
                        }),
                      ],
                    }),
                  ],
                },
                g.type
              );
            }),
          }),
        ],
      }),
      c.jsx("div", {
        className:
          "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 rounded-2xl shadow-md p-8 md:p-12 mb-16",
        children: c.jsxs("div", {
          className: "max-w-3xl mx-auto text-center",
          children: [
            c.jsx("h2", {
              className: "mb-6 text-gray-800",
              children: "Ինչու՞ ընտրել Bookvana",
            }),
            c.jsxs("div", {
              className: "grid md:grid-cols-2 gap-6 text-left",
              children: [
                c.jsxs("div", {
                  className: "flex gap-3",
                  children: [
                    c.jsx(Fr, {
                      className: "w-6 h-6 text-green-500 flex-shrink-0",
                    }),
                    c.jsxs("div", {
                      children: [
                        c.jsx("h3", {
                          className: "text-sm text-gray-800 mb-1",
                          children: "Հարուստ հավաքածու",
                        }),
                        c.jsx("p", {
                          className: "text-sm text-gray-600",
                          children:
                            "50+ գիրք անգլերեն և ռուսերեն՝ տեխնիկական գրականություն և դասական գեղարվեստ",
                        }),
                      ],
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "flex gap-3",
                  children: [
                    c.jsx(Fr, {
                      className: "w-6 h-6 text-green-500 flex-shrink-0",
                    }),
                    c.jsxs("div", {
                      children: [
                        c.jsx("h3", {
                          className: "text-sm text-gray-800 mb-1",
                          children: "Ճկուն ձևաչափեր",
                        }),
                        c.jsx("p", {
                          className: "text-sm text-gray-600",
                          children:
                            "Ընտրեք PDF թվային ձևաչափը կամ վերցրեք ֆիզիկական գիրքը մեր գրադարանից",
                        }),
                      ],
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "flex gap-3",
                  children: [
                    c.jsx(Fr, {
                      className: "w-6 h-6 text-green-500 flex-shrink-0",
                    }),
                    c.jsxs("div", {
                      children: [
                        c.jsx("h3", {
                          className: "text-sm text-gray-800 mb-1",
                          children: "Հարմար վարձակալություն",
                        }),
                        c.jsx("p", {
                          className: "text-sm text-gray-600",
                          children:
                            "14 օր սկզբնական ժամկետ և երկարացման հնարավորություն",
                        }),
                      ],
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "flex gap-3",
                  children: [
                    c.jsx(Fr, {
                      className: "w-6 h-6 text-green-500 flex-shrink-0",
                    }),
                    c.jsxs("div", {
                      children: [
                        c.jsx("h3", {
                          className: "text-sm text-gray-800 mb-1",
                          children: "Մատչելի գներ",
                        }),
                        c.jsx("p", {
                          className: "text-sm text-gray-600",
                          children:
                            "Անվճար պլան և մատչելի գներով պրեմիում ծառայություններ",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      c.jsxs("div", {
        className: "bg-white rounded-2xl shadow-md p-8 md:p-12",
        children: [
          c.jsx("h2", {
            className: "mb-8 text-gray-800 text-center",
            children: "Ինչպե՞ս է աշխատում",
          }),
          c.jsxs("div", {
            className: "grid md:grid-cols-3 gap-8 max-w-4xl mx-auto",
            children: [
              c.jsxs("div", {
                className: "text-center",
                children: [
                  c.jsx("div", {
                    className:
                      "w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white text-2xl",
                    children: "1",
                  }),
                  c.jsx("h3", {
                    className: "mb-2 text-gray-800",
                    children: "Ընտրեք գիրքը",
                  }),
                  c.jsx("p", {
                    className: "text-sm text-gray-600",
                    children:
                      "Ավելացրեք զամբյուղ և ընտրեք PDF կամ ֆիզիկական ձևաչափը",
                  }),
                ],
              }),
              c.jsxs("div", {
                className: "text-center",
                children: [
                  c.jsx("div", {
                    className:
                      "w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full flex items-center justify-center text-white text-2xl",
                    children: "2",
                  }),
                  c.jsx("h3", {
                    className: "mb-2 text-gray-800",
                    children: "Ամրագրեք",
                  }),
                  c.jsx("p", {
                    className: "text-sm text-gray-600",
                    children:
                      "Մուտք գործեք և հաստատեք ամրագրումը՝ 14 օր ժամկետով",
                  }),
                ],
              }),
              c.jsxs("div", {
                className: "text-center",
                children: [
                  c.jsx("div", {
                    className:
                      "w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-white text-2xl",
                    children: "3",
                  }),
                  c.jsx("h3", {
                    className: "mb-2 text-gray-800",
                    children: "Վայելեք",
                  }),
                  c.jsx("p", {
                    className: "text-sm text-gray-600",
                    children:
                      "Ներբեռնեք PDF-ը կամ վերցրեք գիրքը մեր գրադարանից",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Qx() {
  const [o, l] = z.useState("basic"),
    [s, u] = z.useState(null),
    [d, f] = z.useState(!1),
    [m, g] = z.useState(""),
    [v, y] = z.useState(""),
    [w, h] = z.useState(""),
    [A, F] = z.useState(""),
    j = [
      {
        type: "basic",
        name: "Basic",
        nameArm: "Basic",
        price: 0,
        duration: "Free",
        icon: ml,
        color: "from-gray-400 to-gray-500",
        features: [
          "5 գիրք միաժամանակ վարձակալության համար",
          "Միայն PDF ֆորմատ",
          "14 օր վարձակալության ժամկետ",
          "1 անգամ երկարացման հնարավորություն",
          "Ստանդարտ աջակցություն էլ. փոստով",
          "Հասանելիություն հիմնական հավաքածուին",
        ],
      },
      {
        type: "premium",
        name: "Premium",
        nameArm: "Premium",
        price: 5e3,
        duration: "Monthly",
        icon: Ci,
        color: "from-purple-500 to-purple-600",
        features: [
          "20 գիրք միաժամանակ վարձակալության համար",
          "PDF և ֆիզիկական վերցնելու հնարավորություն",
          "14 օր վարձակալության ժամկետ",
          "3 անգամ անվճար երկարացում",
          "Առաջնային աջակցություն 24/7",
          "Նոր գրքերի նախազգուշացումներ",
          "Անվճար գրքի պահում 48 ժամ",
          "Հատուկ զեղչեր և առաջարկներ",
        ],
      },
      {
        type: "elite",
        name: "Elite",
        nameArm: "Elite",
        price: 2e5,
        duration: "5 yeay (one-time payment)",
        icon: Ei,
        color: "from-amber-400 to-yellow-500",
        features: [
          "Անսահմանափակ գրքեր միաժամանակ",
          "Բոլոր ձևաչափերը՝ PDF և ֆիզիկական",
          "30 օր վարձակալության ժամկետ",
          "Անսահմանափակ անվճար երկարացումներ",
          "VIP անհատական աջակցություն",
          "Էքսկլուզիվ հասանելիություն նոր գրքերին",
          "Անվճար տնային առաքում",
          "Անվճար գրքի պահում 7 օր",
          "5 տարի գործունեության ամբողջ ընթացքում",
        ],
      },
    ],
    T = (U) => {
      if (U === o) {
        ve.error("Դուք արդեն ունեք այս անդամակցությունը");
        return;
      }
      if (U === "basic") {
        ve.success("Դուք հաջողությամբ անցել եք հիմնական պլանին"), l(U);
        return;
      }
      u(U), f(!0);
    },
    R = async (U) => {
      if ((U.preventDefault(), !m || !v || !w || !A)) {
        ve.error("Խնդրում ենք լրացնել բոլոր դաշտերը");
        return;
      }
      if (!s) {
        ve.error("Պլանը ընտրված չէ");
        return;
      }
      const O = localStorage.getItem("user_id"),
        Q = j.find((le) => le.type === s);
      if (Q)
        try {
          const le = await je.post(
            "https://bookvanalibb.free.nf/backend/membership.php",
            {
              user_id: O,
              plan_type: Q.type,
              plan_name: Q.nameArm,
              price: Q.price,
              duration: Q.duration,
              card_name: A,
              card_number: m,
              expiry_date: v,
              cvv: w,
            }
          );
          ve.success(le.data.message || "Վճարումը հաջողությամբ կատարվեց!"),
            l(s),
            f(!1),
            g(""),
            y(""),
            h(""),
            F(""),
            u(null);
        } catch (le) {
          console.error(le), ve.error("Սխալ տեղի ունեցավ՝ փորձեք կրկին։");
        }
    },
    D = (U) => {
      const O = U.replace(/\s/g, "");
      return (O.match(/.{1,4}/g)?.join(" ") || O).slice(0, 19);
    },
    G = (U) => {
      const O = U.replace(/\D/g, "");
      return O.length >= 2 ? O.slice(0, 2) + "/" + O.slice(2, 4) : O;
    },
    J = () => j.find((U) => U.type === o);
  return c.jsxs("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8",
    children: [
      c.jsxs("div", {
        className: "mb-8",
        children: [
          c.jsx("h1", {
            className: "mb-2 text-gray-800",
            children: "Անդամակցություն և վճարում",
          }),
          c.jsx("p", {
            className: "text-gray-600",
            children: "Ընտրեք ձեր անդամակցության պլանը",
          }),
        ],
      }),
      c.jsxs("div", {
        className: "mb-8 p-6 bg-white rounded-2xl shadow-md",
        children: [
          c.jsx("p", {
            className: "text-sm text-gray-600 mb-2",
            children: "Ձեր ընթացիկ անդամակցությունը",
          }),
          c.jsx("div", {
            className: "flex items-center gap-3",
            children: (() => {
              const U = J();
              if (!U) return null;
              const O = U.icon;
              return c.jsxs(c.Fragment, {
                children: [
                  c.jsx("div", {
                    className: `w-12 h-12 rounded-full bg-gradient-to-r ${U.color} flex items-center justify-center`,
                    children: c.jsx(O, { className: "w-6 h-6 text-white" }),
                  }),
                  c.jsxs("div", {
                    children: [
                      c.jsx("h3", {
                        className: "text-gray-800",
                        children: U.nameArm,
                      }),
                      c.jsx("p", {
                        className: "text-sm text-gray-600",
                        children: U.name,
                      }),
                    ],
                  }),
                ],
              });
            })(),
          }),
        ],
      }),
      c.jsx("div", {
        className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-8",
        children: j.map((U) => {
          const O = U.icon,
            Q = U.type === o;
          return c.jsxs(
            "div",
            {
              className: `relative bg-white rounded-2xl shadow-md overflow-hidden transition-all hover:shadow-xl ${
                Q ? "ring-2 ring-orange-500" : ""
              }`,
              children: [
                Q &&
                  c.jsx("div", {
                    className:
                      "absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full text-xs",
                    children: "Ընթացիկ",
                  }),
                c.jsxs("div", {
                  className: `p-6 bg-gradient-to-r ${U.color} text-white`,
                  children: [
                    c.jsx("div", {
                      className:
                        "w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center",
                      children: c.jsx(O, { className: "w-8 h-8" }),
                    }),
                    c.jsx("h3", {
                      className: "text-center mb-2",
                      children: U.nameArm,
                    }),
                    c.jsx("p", {
                      className: "text-center text-white/80 text-sm mb-4",
                      children: U.name,
                    }),
                    c.jsxs("div", {
                      className: "text-center",
                      children: [
                        c.jsx("span", {
                          className: "text-3xl",
                          children: U.price.toLocaleString("hy-AM"),
                        }),
                        c.jsx("span", {
                          className: "text-sm ml-1",
                          children: "֏",
                        }),
                        c.jsx("p", {
                          className: "text-sm text-white/80 mt-1",
                          children: U.duration,
                        }),
                      ],
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "p-6",
                  children: [
                    c.jsx("ul", {
                      className: "space-y-3 mb-6",
                      children: U.features.map((le, Y) =>
                        c.jsxs(
                          "li",
                          {
                            className:
                              "flex items-start gap-2 text-sm text-gray-700",
                            children: [
                              c.jsx(Fr, {
                                className:
                                  "w-5 h-5 text-green-500 flex-shrink-0",
                              }),
                              c.jsx("span", { children: le }),
                            ],
                          },
                          Y
                        )
                      ),
                    }),
                    c.jsx("button", {
                      onClick: () => T(U.type),
                      disabled: Q,
                      className: `w-full py-3 rounded-xl transition-all ${
                        Q
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                          : `bg-gradient-to-r ${U.color} text-white hover:shadow-lg hover:scale-105`
                      }`,
                      children: Q ? "Ընթացիկ պլանը" : "Ընտրել պլանը",
                    }),
                  ],
                }),
              ],
            },
            U.type
          );
        }),
      }),
      d &&
        s &&
        c.jsx("div", {
          className:
            "fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50",
          children: c.jsx("div", {
            className:
              "bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto",
            children: c.jsxs("div", {
              className: "p-6",
              children: [
                c.jsxs("div", {
                  className: "flex items-center justify-between mb-6",
                  children: [
                    c.jsx("h2", {
                      className: "text-gray-800",
                      children: "Վճարման տվյալներ",
                    }),
                    c.jsx("button", {
                      onClick: () => f(!1),
                      className: "text-gray-400 hover:text-gray-600",
                      children: "✕",
                    }),
                  ],
                }),
                c.jsxs("form", {
                  onSubmit: R,
                  className: "space-y-4",
                  children: [
                    c.jsxs("div", {
                      children: [
                        c.jsx("label", {
                          className: "block text-sm text-gray-700 mb-2",
                          children: "Քարտատիրոջ անուն",
                        }),
                        c.jsx("input", {
                          type: "text",
                          value: A,
                          onChange: (U) => F(U.target.value),
                          placeholder: "Անուն Ազգանուն",
                          className:
                            "w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500",
                        }),
                      ],
                    }),
                    c.jsxs("div", {
                      children: [
                        c.jsx("label", {
                          className: "block text-sm text-gray-700 mb-2",
                          children: "Քարտի համար",
                        }),
                        c.jsxs("div", {
                          className: "relative",
                          children: [
                            c.jsx(Rh, {
                              className:
                                "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400",
                            }),
                            c.jsx("input", {
                              type: "text",
                              value: m,
                              onChange: (U) => g(D(U.target.value)),
                              placeholder: "1234 5678 9012 3456",
                              className:
                                "w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500",
                            }),
                          ],
                        }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "grid grid-cols-2 gap-4",
                      children: [
                        c.jsxs("div", {
                          children: [
                            c.jsx("label", {
                              className: "block text-sm text-gray-700 mb-2",
                              children: "Վավերականություն",
                            }),
                            c.jsxs("div", {
                              className: "relative",
                              children: [
                                c.jsx(Sh, {
                                  className:
                                    "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400",
                                }),
                                c.jsx("input", {
                                  type: "text",
                                  value: v,
                                  onChange: (U) => y(G(U.target.value)),
                                  placeholder: "ԱԱ/ՏՏ",
                                  maxLength: 5,
                                  className:
                                    "w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500",
                                }),
                              ],
                            }),
                          ],
                        }),
                        c.jsxs("div", {
                          children: [
                            c.jsx("label", {
                              className: "block text-sm text-gray-700 mb-2",
                              children: "CVV",
                            }),
                            c.jsxs("div", {
                              className: "relative",
                              children: [
                                c.jsx(ul, {
                                  className:
                                    "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400",
                                }),
                                c.jsx("input", {
                                  type: "text",
                                  value: w,
                                  onChange: (U) =>
                                    h(
                                      U.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 3)
                                    ),
                                  placeholder: "123",
                                  maxLength: 3,
                                  className:
                                    "w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    c.jsxs("button", {
                      type: "submit",
                      className:
                        "w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl hover:shadow-lg transition-all",
                      children: [
                        "Վճարել",
                        " ",
                        j
                          .find((U) => U.type === s)
                          ?.price.toLocaleString("hy-AM"),
                        " ",
                        "֏",
                      ],
                    }),
                  ],
                }),
                c.jsxs("div", {
                  className: "mt-4 p-3 bg-blue-50 rounded-lg",
                  children: [
                    c.jsxs("div", {
                      className:
                        "flex items-center gap-2 text-xs text-blue-700 mb-1",
                      children: [
                        c.jsx(ul, { className: "w-4 h-4" }),
                        c.jsx("span", {
                          children: "Անվտանգ վճարում SSL ծածկագրմամբ",
                        }),
                      ],
                    }),
                    c.jsx("p", {
                      className: "text-xs text-blue-600",
                      children:
                        "Սա ցուցադրական վճարման ֆորմա է։ Իրական վճարումներ չեն կատարվում։",
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
    ],
  });
}
const hi = "https://bookvanalibb.free.nf/backend";
function qx({ onLogin: o, onNavigate: l }) {
  const [s, u] = z.useState("login"),
    [d, f] = z.useState(""),
    [m, g] = z.useState(""),
    [v, y] = z.useState(""),
    [w, h] = z.useState(""),
    [A, F] = z.useState(!1),
    [j, T] = z.useState(!1),
    R = async (D) => {
      if ((D.preventDefault(), s === "login")) {
        if (!d || !m) {
          ve.error("Խնդրում ենք լրացնել բոլոր դաշտերը");
          return;
        }
        try {
          const J = (
            await je.post(
              `${hi}/login.php`,
              { email: d, password: m },
              { headers: { "Content-Type": "application/json" } }
            )
          ).data;
          J.success
            ? (ve.success(J.message || "Դուք հաջողությամբ մուտք գործեցիք"),
              localStorage.setItem("user_id", J.user_id),
              o(J.name || "Օգտատեր"),
              l("home"))
            : ve.error(J.message || "Սխալ մուտքագրված տվյալներ");
        } catch (G) {
          console.error("Login error:", G),
            ve.error("Սերվերի սխալ․ ստուգեք կապը backend-ի հետ");
        }
      } else if (s === "register") {
        if (!v || !d || !m || !w) {
          ve.error("Խնդրում ենք լրացնել բոլոր դաշտերը");
          return;
        }
        if (m !== w) {
          ve.error("Գաղտնաբառերը չեն համընկնում");
          return;
        }
        try {
          const J = (
            await je.post(
              `${hi}/registration.php`,
              { full_name: v, email: d, password1: m },
              { headers: { "Content-Type": "application/json" } }
            )
          ).data;
          J.success
            ? (ve.success("Գրանցումը հաջողությամբ ավարտվեց"),
              u("login"),
              g(""),
              h(""))
            : ve.error(J.message || "Գրանցումը ձախողվեց");
        } catch (G) {
          console.error("Registration error:", G),
            ve.error("Սերվերի սխալ․ ստուգեք backend-ի կապը");
        }
      } else if (s === "forgot") {
        if (!d) {
          ve.error("Խնդրում ենք մուտքագրել էլ. փոստը");
          return;
        }
        try {
          const J = await (
            await fetch(`${hi}/forgot.php`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email: d }),
            })
          ).json();
          J.success
            ? (ve.success("Վերականգնման հղումը ուղարկվել է"), u("login"))
            : ve.error(J.message || "Սխալ էլ. փոստ");
        } catch {
          ve.error("Սերվերի սխալ․ ստուգեք backend-ի հետ կապը");
        }
      }
    };
  return c.jsx("div", {
    className:
      "min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12",
    children: c.jsxs("div", {
      className: "max-w-md w-full",
      children: [
        c.jsxs("div", {
          className: "text-center mb-8",
          children: [
            c.jsx("div", {
              className:
                "w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-xl",
              children: c.jsx("img", {
                src: Sl,
                alt: "Bookvana",
                className: "w-full h-full object-cover",
              }),
            }),
            c.jsx("h1", {
              className:
                "mb-2 bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent",
              children: "Bookvana",
            }),
            c.jsxs("p", {
              className: "text-gray-600",
              children: [
                s === "login" && "Մուտք գործեք ձեր հաշիվ",
                s === "register" && "Ստեղծեք նոր հաշիվ",
                s === "forgot" && "Վերականգնել գաղտնաբառը",
              ],
            }),
          ],
        }),
        c.jsxs("div", {
          className: "bg-white rounded-2xl shadow-xl p-8",
          children: [
            c.jsxs("form", {
              onSubmit: R,
              className: "space-y-4",
              children: [
                s === "register" &&
                  c.jsxs("div", {
                    children: [
                      c.jsx("label", {
                        className: "block text-sm text-gray-700 mb-2",
                        children: "Անուն Ազգանուն",
                      }),
                      c.jsxs("div", {
                        className: "relative",
                        children: [
                          c.jsx(Do, {
                            className:
                              "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400",
                          }),
                          c.jsx("input", {
                            type: "text",
                            value: v,
                            onChange: (D) => y(D.target.value),
                            placeholder: "Անուն Ազգանուն",
                            className:
                              "w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:ring-2 ring-orange-500",
                          }),
                        ],
                      }),
                    ],
                  }),
                c.jsxs("div", {
                  children: [
                    c.jsx("label", {
                      className: "block text-sm text-gray-700 mb-2",
                      children: "Էլ. փոստ",
                    }),
                    c.jsxs("div", {
                      className: "relative",
                      children: [
                        c.jsx(df, {
                          className:
                            "absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400",
                        }),
                        c.jsx("input", {
                          type: "email",
                          value: d,
                          onChange: (D) => f(D.target.value),
                          placeholder: "example@mail.com",
                          className:
                            "w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:ring-2 ring-orange-500",
                        }),
                      ],
                    }),
                  ],
                }),
                s !== "forgot" &&
                  c.jsxs("div", {
                    children: [
                      c.jsx("label", {
                        className: "block text-sm text-gray-700 mb-2",
                        children: "Գաղտնաբառ",
                      }),
                      c.jsxs("div", {
                        className: "relative",
                        children: [
                          c.jsx(ul, {
                            className:
                              "absolute left-3 -translate-y-1/2 top-1/2 w-5 h-5 text-gray-400",
                          }),
                          c.jsx("input", {
                            type: A ? "text" : "password",
                            value: m,
                            onChange: (D) => g(D.target.value),
                            placeholder: "••••••••",
                            className:
                              "w-full pl-12 pr-12 py-3 bg-gray-50 rounded-xl focus:ring-2 ring-orange-500",
                          }),
                          c.jsx("button", {
                            type: "button",
                            onClick: () => F(!A),
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 text-gray-500",
                            children: A ? c.jsx(Pd, {}) : c.jsx(Td, {}),
                          }),
                        ],
                      }),
                    ],
                  }),
                s === "register" &&
                  c.jsxs("div", {
                    children: [
                      c.jsx("label", {
                        className: "block text-sm text-gray-700 mb-2",
                        children: "Կրկնել գաղտնաբառը",
                      }),
                      c.jsxs("div", {
                        className: "relative",
                        children: [
                          c.jsx(ul, {
                            className:
                              "absolute left-3 -translate-y-1/2 top-1/2 w-5 h-5 text-gray-400",
                          }),
                          c.jsx("input", {
                            type: j ? "text" : "password",
                            value: w,
                            onChange: (D) => h(D.target.value),
                            placeholder: "••••••••",
                            className:
                              "w-full pl-12 pr-12 py-3 bg-gray-50 rounded-xl focus:ring-2 ring-orange-500",
                          }),
                          c.jsx("button", {
                            type: "button",
                            onClick: () => T(!j),
                            className:
                              "absolute right-3 top-1/2 -translate-y-1/2 text-gray-500",
                            children: j ? c.jsx(Pd, {}) : c.jsx(Td, {}),
                          }),
                        ],
                      }),
                    ],
                  }),
                s === "login" &&
                  c.jsx("div", {
                    className: "text-right",
                    children: c.jsx("button", {
                      type: "button",
                      className: "text-orange-600 text-sm",
                      onClick: () => u("forgot"),
                      children: "Մոռացե՞լ եք գաղտնաբառը",
                    }),
                  }),
                c.jsxs("button", {
                  type: "submit",
                  className:
                    "w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all",
                  children: [
                    s === "login" && "Մուտք",
                    s === "register" && "Գրանցվել",
                    s === "forgot" && "Ուղարկել հղումը",
                  ],
                }),
              ],
            }),
            c.jsxs("div", {
              className: "text-center mt-6",
              children: [
                s === "login" &&
                  c.jsxs("p", {
                    className: "text-sm",
                    children: [
                      "Չունե՞ք հաշիվ․",
                      " ",
                      c.jsx("button", {
                        className: "text-orange-600",
                        onClick: () => u("register"),
                        children: "Գրանցվել",
                      }),
                    ],
                  }),
                (s === "register" || s === "forgot") &&
                  c.jsxs("p", {
                    className: "text-sm",
                    children: [
                      "Արդեն ունե՞ք հաշիվ․",
                      " ",
                      c.jsx("button", {
                        className: "text-orange-600",
                        onClick: () => u("login"),
                        children: "Մուտք գործել",
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function Gx({
  currentPage: o,
  onNavigate: l,
  isLoggedIn: s,
  userName: u,
  onLogout: d,
  cartCount: f = 0,
}) {
  const [m, g] = z.useState(!1),
    v = [
      { label: "Գլխավոր", page: "home" },
      { label: "Գրքերի ցանկ", page: "catalog" },
      { label: "Անդամակցություն", page: "membership" },
      { label: "Զամբյուղ", page: "cart" },
      { label: "Ամրագրում", page: "countdowntimer" },
      { label: "Մեր մասին", page: "about" },
    ];
  return c.jsxs("nav", {
    className: "bg-white border-b border-gray-200 sticky top-0 z-50",
    children: [
      c.jsx("div", {
        className:
          "bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500",
        children: c.jsx("div", {
          className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2",
          children: c.jsx("div", {
            className: "flex justify-end items-center gap-6 text-white text-sm",
            children: c.jsx("div", {
              className: "flex items-center gap-6",
              children: s
                ? c.jsxs(c.Fragment, {
                    children: [
                      c.jsxs("button", {
                        onClick: () => l("profile"),
                        className:
                          "flex items-center gap-2 hover:text-orange-100 transition-colors",
                        children: [
                          c.jsx(Do, { className: "w-4 h-4" }),
                          c.jsx("span", {
                            className: "underline-offset-2 hover:underline",
                            children: u,
                          }),
                        ],
                      }),
                      c.jsxs("button", {
                        onClick: () => {
                          localStorage.removeItem("user_id"), d();
                        },
                        className:
                          "flex items-center gap-1 hover:text-orange-100 transition-colors",
                        children: [c.jsx(Od, { className: "w-4 h-4" }), "Ելք"],
                      }),
                    ],
                  })
                : c.jsxs("button", {
                    onClick: () => l("auth"),
                    className:
                      "flex items-center gap-1 hover:text-orange-100 transition-colors",
                    children: [c.jsx(Do, { className: "w-4 h-4" }), "Մուտք"],
                  }),
            }),
          }),
        }),
      }),
      c.jsxs("div", {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
        children: [
          c.jsxs("div", {
            className: "flex justify-between items-center h-24",
            children: [
              c.jsxs("button", {
                onClick: () => l("home"),
                className: "flex items-center gap-4 group",
                children: [
                  c.jsx("div", {
                    className:
                      "w-16 h-16 rounded-full overflow-hidden border-2 border-orange-200 transition-transform group-hover:scale-105",
                    children: c.jsx("img", {
                      src: Sl,
                      alt: "Bookvana Logo",
                      className: "w-full h-full object-cover",
                    }),
                  }),
                  c.jsxs("div", {
                    className: "text-left",
                    children: [
                      c.jsx("div", {
                        className:
                          "text-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 bg-clip-text text-transparent tracking-wide",
                        children: "Bookvana",
                      }),
                      c.jsx("div", {
                        className: "text-xs text-gray-500 mt-1",
                        children: "Գրադարանային համակարգ",
                      }),
                    ],
                  }),
                ],
              }),
              c.jsx("div", {
                className: "hidden md:flex items-center gap-1",
                children: v.map((y) =>
                  c.jsxs(
                    "button",
                    {
                      onClick: () => l(y.page),
                      className: `relative px-6 py-3 transition-all ${
                        o === y.page
                          ? "text-orange-600 bg-orange-50 rounded-lg"
                          : "text-gray-700 hover:text-orange-500 hover:bg-orange-50/50 rounded-lg"
                      }`,
                      children: [
                        y.label,
                        y.page === "cart" &&
                          f > 0 &&
                          c.jsx("span", {
                            className:
                              "absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs",
                            children: f,
                          }),
                      ],
                    },
                    y.page
                  )
                ),
              }),
              c.jsx("button", {
                onClick: () => g(!m),
                className:
                  "md:hidden text-gray-700 hover:text-orange-600 transition-colors",
                children: m
                  ? c.jsx(_i, { className: "w-6 h-6" })
                  : c.jsx(Qh, { className: "w-6 h-6" }),
              }),
            ],
          }),
          m &&
            c.jsxs("div", {
              className: "md:hidden pb-4 space-y-2",
              children: [
                v.map((y) =>
                  c.jsx(
                    "button",
                    {
                      onClick: () => {
                        l(y.page), g(!1);
                      },
                      className: `block w-full text-left px-4 py-2 rounded-lg transition-all ${
                        o === y.page
                          ? "bg-gradient-to-r from-orange-100 to-amber-100 text-orange-600"
                          : "text-gray-700 hover:bg-orange-50"
                      }`,
                      children: y.label,
                    },
                    y.page
                  )
                ),
                c.jsx("div", {
                  className: "pt-2 border-t border-gray-200",
                  children: s
                    ? c.jsxs(c.Fragment, {
                        children: [
                          c.jsxs("button", {
                            onClick: () => {
                              l("profile"), g(!1);
                            },
                            className:
                              "w-full text-left px-4 py-2 flex items-center gap-2 text-gray-800 hover:text-orange-600",
                            children: [
                              c.jsx(Do, {
                                className: "w-4 h-4 text-orange-600",
                              }),
                              u,
                            ],
                          }),
                          c.jsxs("button", {
                            onClick: () => {
                              d(), g(!1);
                            },
                            className:
                              "w-full text-left px-4 py-2 text-gray-600 hover:text-orange-600 flex items-center gap-2",
                            children: [
                              c.jsx(Od, { className: "w-4 h-4" }),
                              "Ելք",
                            ],
                          }),
                        ],
                      })
                    : c.jsx("button", {
                        onClick: () => {
                          l("auth"), g(!1);
                        },
                        className:
                          "w-full px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg",
                        children: "Մուտք",
                      }),
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function Yx() {
  return c.jsx("footer", {
    className:
      "bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 text-white mt-20 border-t-4 border-orange-700",
    children: c.jsxs("div", {
      className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16",
      children: [
        c.jsxs("div", {
          className: "grid grid-cols-1 md:grid-cols-2 gap-12",
          children: [
            c.jsxs("div", {
              children: [
                c.jsx("h3", {
                  className: "text-2xl mb-6",
                  children: "Bookvana",
                }),
                c.jsx("p", {
                  className: "text-orange-100 text-base leading-relaxed",
                  children:
                    "Գիտելիքը արևի պես է՝ տարածիր այն։ Մենք ձեզ համար ստեղծել ենք ժամանակակից և հարմար գրադարանի համակարգ։",
                }),
              ],
            }),
            c.jsxs("div", {
              children: [
                c.jsx("h3", { className: "text-2xl mb-6", children: "Կապ" }),
                c.jsxs("div", {
                  className: "space-y-4 text-base",
                  children: [
                    c.jsxs("div", {
                      className: "flex items-center gap-3 text-orange-100",
                      children: [
                        c.jsx(Gh, { className: "w-5 h-5" }),
                        c.jsx("span", { children: "+374 10 123456" }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "flex items-center gap-3 text-orange-100",
                      children: [
                        c.jsx(df, { className: "w-5 h-5" }),
                        c.jsx("span", { children: "info@bookvana.am" }),
                      ],
                    }),
                    c.jsxs("div", {
                      className: "flex items-center gap-3 text-orange-100",
                      children: [
                        c.jsx(Wh, { className: "w-5 h-5" }),
                        c.jsx("span", { children: "Երևան, Հայաստան" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        c.jsx("div", {
          className:
            "mt-12 pt-8 border-t border-white/30 text-center text-base text-orange-100",
          children: c.jsx("p", {
            children: "© 2025 Bookvana. Բոլոր իրավունքները պաշտպանված են։",
          }),
        }),
      ],
    }),
  });
}
var Jx = (o, l, s, u, d, f, m, g) => {
    let v = document.documentElement,
      y = ["light", "dark"];
    function w(F) {
      (Array.isArray(o) ? o : [o]).forEach((j) => {
        let T = j === "class",
          R = T && f ? d.map((D) => f[D] || D) : d;
        T
          ? (v.classList.remove(...R), v.classList.add(f && f[F] ? f[F] : F))
          : v.setAttribute(j, F);
      }),
        h(F);
    }
    function h(F) {
      g && y.includes(F) && (v.style.colorScheme = F);
    }
    function A() {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    if (u) w(u);
    else
      try {
        let F = localStorage.getItem(l) || s,
          j = m && F === "system" ? A() : F;
        w(j);
      } catch {}
  },
  Zx = z.createContext(void 0),
  Kx = { setTheme: (o) => {}, themes: [] },
  Xx = () => {
    var o;
    return (o = z.useContext(Zx)) != null ? o : Kx;
  };
z.memo(
  ({
    forcedTheme: o,
    storageKey: l,
    attribute: s,
    enableSystem: u,
    enableColorScheme: d,
    defaultTheme: f,
    value: m,
    themes: g,
    nonce: v,
    scriptProps: y,
  }) => {
    let w = JSON.stringify([s, l, f, o, g, m, u, d]).slice(1, -1);
    return z.createElement("script", {
      ...y,
      suppressHydrationWarning: !0,
      nonce: typeof window > "u" ? v : "",
      dangerouslySetInnerHTML: { __html: `(${Jx.toString()})(${w})` },
    });
  }
);
const ev = ({ ...o }) => {
  const { theme: l = "system" } = Xx();
  return c.jsx(cy, {
    theme: l,
    className: "toaster group",
    style: {
      "--normal-bg": "var(--popover)",
      "--normal-text": "var(--popover-foreground)",
      "--normal-border": "var(--border)",
    },
    ...o,
  });
};
function tv() {
  const [o, l] = z.useState([]),
    [s, u] = z.useState(!0),
    d = localStorage.getItem("user_id");
  return (
    z.useEffect(() => {
      (async () => {
        try {
          const m = await je.get(
            "https://bookvanalibb.free.nf/backend/reservations.php",
            { params: { user_id: d } }
          );
          m.data.success ? l(m.data.data) : l([]);
        } catch (m) {
          console.error("Fetch error:", m);
        }
      })();
    }, [d]),
    c.jsxs("div", {
      className: "max-w-6xl mx-auto px-6 py-10",
      children: [
        c.jsxs("h1", {
          className: "text-3xl font-bold mb-8 flex items-center gap-3",
          children: [
            c.jsx(pn, { className: "w-8 h-8 text-orange-500" }),
            " Իմ ամրագրումները",
          ],
        }),
        o.length === 0
          ? c.jsxs("div", {
              className:
                "text-center py-26 text-gray-500 bg-white rounded-xl shadow-sm",
              children: [
                c.jsx(uf, {
                  className: "mx-auto w-10 h-10 text-gray-400 mb-3",
                }),
                c.jsx("p", {
                  className: "text-lg",
                  children: "Դուք դեռ ամրագրում չունեք 📚",
                }),
              ],
            })
          : c.jsx("div", {
              className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
              children: o.map((f) =>
                c.jsxs(
                  "div",
                  {
                    className:
                      "group grid sm:grid-cols-2 lg:grid-cols-2 flex flex-col overflow-hidden border rounded-2xl shadow-md hover:shadow-lg transition-all bg-gradient-to-b from-white to-gray-50",
                    children: [
                      c.jsx("div", {
                        className: "relative",
                        children: c.jsx("img", {
                          src: f.cover_image
                            ? f.cover_image.startsWith("http")
                              ? f.cover_image
                              : `https://bookvanalibb.free.nf/backend/${f.cover_image}`
                            : "/placeholder-book.jpg",
                          alt: f.title,
                          className:
                            "w-full h-56 object-cover group-hover:scale-105 transition-transform",
                        }),
                      }),
                      c.jsxs("div", {
                        className: "flex-1 p-4",
                        children: [
                          c.jsx("h2", {
                            className:
                              "font-semibold text-lg line-clamp-1 text-gray-800",
                            children: f.title,
                          }),
                          c.jsx("p", {
                            className: "text-sm text-gray-500 line-clamp-1",
                            children: f.author,
                          }),
                          c.jsxs("div", {
                            className: "mt-2 text-sm text-gray-600 space-y-1",
                            children: [
                              c.jsxs("p", {
                                children: [
                                  "Ժանր՝",
                                  " ",
                                  c.jsx("span", {
                                    className: "font-medium text-orange-600",
                                    children: f.genre || "Չնշված",
                                  }),
                                ],
                              }),
                              c.jsxs("p", {
                                children: [
                                  "Ամրագրում՝",
                                  " ",
                                  c.jsx("span", {
                                    className: "text-gray-500",
                                    children: f.reservation_date,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          c.jsx("div", {
                            children: c.jsxs("p", {
                              children: [
                                "Վերջնաժամկետ՝",
                                " ",
                                c.jsxs("span", {
                                  className: "text-gray-500",
                                  children: [
                                    f.reservation_date.split(
                                      f.reservation_date.split("-")[2]
                                    ),
                                    +f.reservation_date.split("-")[2] + 14,
                                  ],
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  },
                  f.reservation_id
                )
              ),
            }),
      ],
    })
  );
}
function nv() {
  const [o, l] = z.useState("home"),
    [s, u] = z.useState(!1),
    [d, f] = z.useState(""),
    [m, g] = z.useState([]),
    v = (T) => {
      u(!0), f(T), l("catalog");
    },
    y = () => {
      localStorage.removeItem("user_id"), u(!1);
    },
    w = (T) => {
      l(T);
    },
    h = (T, R) => {
      g([...m, { book: T, type: R }]);
    },
    A = (T) => {
      g(m.filter((R, D) => D !== T));
    },
    F = () => {
      g([]);
    },
    j = (T, R) => {
      const D = [...m];
      (D[T] = { ...D[T], type: R }), g(D);
    };
  return (
    z.useEffect(() => {
      const T = localStorage.getItem("user_id"),
        R = localStorage.getItem("user_name");
      T && (u(!0), R && f(R));
    }, []),
    c.jsxs("div", {
      className: "min-h-screen bg-white",
      children: [
        c.jsx(Gx, {
          currentPage: o,
          onNavigate: w,
          isLoggedIn: s,
          userName: d,
          onLogout: y,
          cartCount: m.length,
        }),
        c.jsxs("main", {
          className: "pb-16",
          children: [
            o === "home" && c.jsx(Dg, { onNavigate: w, isLoggedIn: s }),
            o === "catalog" &&
              c.jsx(Ux, {
                isLoggedIn: s,
                onNavigate: w,
                cart: m,
                addToCart: h,
                removeFromCart: A,
                clearCart: F,
              }),
            o === "cart" &&
              c.jsx(Hx, {
                isLoggedIn: s,
                onNavigate: w,
                cart: m,
                removeFromCart: A,
                clearCart: F,
                updateCartItemType: j,
              }),
            o === "payments" && c.jsx(Qx, {}),
            o === "profile" &&
              c.jsx(Wx, { isLoggedIn: s, onNavigate: w, cart: m }),
            o === "membership" &&
              c.jsx($x, { onSelectPlan: () => w("payments") }),
            o === "about" && c.jsx(Vx, {}),
            o === "auth" && c.jsx(qx, { onLogin: v }),
            o === "countdowntimer" && c.jsx(tv, { onLogin: v }),
          ],
        }),
        c.jsx(Yx, {}),
        c.jsx(ev, { position: "top-center" }),
      ],
    })
  );
}
hh.createRoot(document.getElementById("root")).render(c.jsx(nv, {}));
