
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model InstagramOAuthState
 * 
 */
export type InstagramOAuthState = $Result.DefaultSelection<Prisma.$InstagramOAuthStatePayload>
/**
 * Model InstagramAccount
 * 
 */
export type InstagramAccount = $Result.DefaultSelection<Prisma.$InstagramAccountPayload>
/**
 * Model AutomationRule
 * 
 */
export type AutomationRule = $Result.DefaultSelection<Prisma.$AutomationRulePayload>
/**
 * Model DefaultReplyConfig
 * 
 */
export type DefaultReplyConfig = $Result.DefaultSelection<Prisma.$DefaultReplyConfigPayload>
/**
 * Model DefaultReplyRecipientState
 * 
 */
export type DefaultReplyRecipientState = $Result.DefaultSelection<Prisma.$DefaultReplyRecipientStatePayload>
/**
 * Model WebhookEvent
 * 
 */
export type WebhookEvent = $Result.DefaultSelection<Prisma.$WebhookEventPayload>
/**
 * Model ExecutionLog
 * 
 */
export type ExecutionLog = $Result.DefaultSelection<Prisma.$ExecutionLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const RuleStatus: {
  ACTIVE: 'ACTIVE',
  PAUSED: 'PAUSED',
  ARCHIVED: 'ARCHIVED'
};

export type RuleStatus = (typeof RuleStatus)[keyof typeof RuleStatus]


export const RuleTriggerType: {
  COMMENT_KEYWORD: 'COMMENT_KEYWORD',
  DM_KEYWORD: 'DM_KEYWORD',
  ALL_COMMENTS: 'ALL_COMMENTS'
};

export type RuleTriggerType = (typeof RuleTriggerType)[keyof typeof RuleTriggerType]


export const InstagramConnectionStatus: {
  CONNECTED: 'CONNECTED',
  REAUTH_REQUIRED: 'REAUTH_REQUIRED',
  DISCONNECTED: 'DISCONNECTED'
};

export type InstagramConnectionStatus = (typeof InstagramConnectionStatus)[keyof typeof InstagramConnectionStatus]


export const WebhookEventType: {
  COMMENT_CREATED: 'COMMENT_CREATED',
  MESSAGE_RECEIVED: 'MESSAGE_RECEIVED'
};

export type WebhookEventType = (typeof WebhookEventType)[keyof typeof WebhookEventType]


export const WebhookEventStatus: {
  RECEIVED: 'RECEIVED',
  PROCESSING: 'PROCESSING',
  PROCESSED: 'PROCESSED',
  FAILED: 'FAILED',
  IGNORED: 'IGNORED'
};

export type WebhookEventStatus = (typeof WebhookEventStatus)[keyof typeof WebhookEventStatus]


export const ExecutionStatus: {
  PROCESSING: 'PROCESSING',
  SENT: 'SENT',
  FAILED: 'FAILED',
  NO_RULE_MATCH: 'NO_RULE_MATCH',
  SKIPPED_COOLDOWN: 'SKIPPED_COOLDOWN',
  SKIPPED_POLICY: 'SKIPPED_POLICY'
};

export type ExecutionStatus = (typeof ExecutionStatus)[keyof typeof ExecutionStatus]

}

export type RuleStatus = $Enums.RuleStatus

export const RuleStatus: typeof $Enums.RuleStatus

export type RuleTriggerType = $Enums.RuleTriggerType

export const RuleTriggerType: typeof $Enums.RuleTriggerType

export type InstagramConnectionStatus = $Enums.InstagramConnectionStatus

export const InstagramConnectionStatus: typeof $Enums.InstagramConnectionStatus

export type WebhookEventType = $Enums.WebhookEventType

export const WebhookEventType: typeof $Enums.WebhookEventType

export type WebhookEventStatus = $Enums.WebhookEventStatus

export const WebhookEventStatus: typeof $Enums.WebhookEventStatus

export type ExecutionStatus = $Enums.ExecutionStatus

export const ExecutionStatus: typeof $Enums.ExecutionStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.instagramOAuthState`: Exposes CRUD operations for the **InstagramOAuthState** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InstagramOAuthStates
    * const instagramOAuthStates = await prisma.instagramOAuthState.findMany()
    * ```
    */
  get instagramOAuthState(): Prisma.InstagramOAuthStateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.instagramAccount`: Exposes CRUD operations for the **InstagramAccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InstagramAccounts
    * const instagramAccounts = await prisma.instagramAccount.findMany()
    * ```
    */
  get instagramAccount(): Prisma.InstagramAccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.automationRule`: Exposes CRUD operations for the **AutomationRule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AutomationRules
    * const automationRules = await prisma.automationRule.findMany()
    * ```
    */
  get automationRule(): Prisma.AutomationRuleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.defaultReplyConfig`: Exposes CRUD operations for the **DefaultReplyConfig** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DefaultReplyConfigs
    * const defaultReplyConfigs = await prisma.defaultReplyConfig.findMany()
    * ```
    */
  get defaultReplyConfig(): Prisma.DefaultReplyConfigDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.defaultReplyRecipientState`: Exposes CRUD operations for the **DefaultReplyRecipientState** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DefaultReplyRecipientStates
    * const defaultReplyRecipientStates = await prisma.defaultReplyRecipientState.findMany()
    * ```
    */
  get defaultReplyRecipientState(): Prisma.DefaultReplyRecipientStateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.webhookEvent`: Exposes CRUD operations for the **WebhookEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WebhookEvents
    * const webhookEvents = await prisma.webhookEvent.findMany()
    * ```
    */
  get webhookEvent(): Prisma.WebhookEventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.executionLog`: Exposes CRUD operations for the **ExecutionLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExecutionLogs
    * const executionLogs = await prisma.executionLog.findMany()
    * ```
    */
  get executionLog(): Prisma.ExecutionLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.9.1
   * Query Engine version: e922089b7d7502aff4249d5da3420f6fa55fc6ad
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    InstagramOAuthState: 'InstagramOAuthState',
    InstagramAccount: 'InstagramAccount',
    AutomationRule: 'AutomationRule',
    DefaultReplyConfig: 'DefaultReplyConfig',
    DefaultReplyRecipientState: 'DefaultReplyRecipientState',
    WebhookEvent: 'WebhookEvent',
    ExecutionLog: 'ExecutionLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "instagramOAuthState" | "instagramAccount" | "automationRule" | "defaultReplyConfig" | "defaultReplyRecipientState" | "webhookEvent" | "executionLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      InstagramOAuthState: {
        payload: Prisma.$InstagramOAuthStatePayload<ExtArgs>
        fields: Prisma.InstagramOAuthStateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InstagramOAuthStateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InstagramOAuthStateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>
          }
          findFirst: {
            args: Prisma.InstagramOAuthStateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InstagramOAuthStateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>
          }
          findMany: {
            args: Prisma.InstagramOAuthStateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>[]
          }
          create: {
            args: Prisma.InstagramOAuthStateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>
          }
          createMany: {
            args: Prisma.InstagramOAuthStateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InstagramOAuthStateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>[]
          }
          delete: {
            args: Prisma.InstagramOAuthStateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>
          }
          update: {
            args: Prisma.InstagramOAuthStateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>
          }
          deleteMany: {
            args: Prisma.InstagramOAuthStateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InstagramOAuthStateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InstagramOAuthStateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>[]
          }
          upsert: {
            args: Prisma.InstagramOAuthStateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramOAuthStatePayload>
          }
          aggregate: {
            args: Prisma.InstagramOAuthStateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInstagramOAuthState>
          }
          groupBy: {
            args: Prisma.InstagramOAuthStateGroupByArgs<ExtArgs>
            result: $Utils.Optional<InstagramOAuthStateGroupByOutputType>[]
          }
          count: {
            args: Prisma.InstagramOAuthStateCountArgs<ExtArgs>
            result: $Utils.Optional<InstagramOAuthStateCountAggregateOutputType> | number
          }
        }
      }
      InstagramAccount: {
        payload: Prisma.$InstagramAccountPayload<ExtArgs>
        fields: Prisma.InstagramAccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InstagramAccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InstagramAccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>
          }
          findFirst: {
            args: Prisma.InstagramAccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InstagramAccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>
          }
          findMany: {
            args: Prisma.InstagramAccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>[]
          }
          create: {
            args: Prisma.InstagramAccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>
          }
          createMany: {
            args: Prisma.InstagramAccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InstagramAccountCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>[]
          }
          delete: {
            args: Prisma.InstagramAccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>
          }
          update: {
            args: Prisma.InstagramAccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>
          }
          deleteMany: {
            args: Prisma.InstagramAccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InstagramAccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InstagramAccountUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>[]
          }
          upsert: {
            args: Prisma.InstagramAccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstagramAccountPayload>
          }
          aggregate: {
            args: Prisma.InstagramAccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInstagramAccount>
          }
          groupBy: {
            args: Prisma.InstagramAccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<InstagramAccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.InstagramAccountCountArgs<ExtArgs>
            result: $Utils.Optional<InstagramAccountCountAggregateOutputType> | number
          }
        }
      }
      AutomationRule: {
        payload: Prisma.$AutomationRulePayload<ExtArgs>
        fields: Prisma.AutomationRuleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AutomationRuleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AutomationRuleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>
          }
          findFirst: {
            args: Prisma.AutomationRuleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AutomationRuleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>
          }
          findMany: {
            args: Prisma.AutomationRuleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>[]
          }
          create: {
            args: Prisma.AutomationRuleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>
          }
          createMany: {
            args: Prisma.AutomationRuleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AutomationRuleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>[]
          }
          delete: {
            args: Prisma.AutomationRuleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>
          }
          update: {
            args: Prisma.AutomationRuleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>
          }
          deleteMany: {
            args: Prisma.AutomationRuleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AutomationRuleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AutomationRuleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>[]
          }
          upsert: {
            args: Prisma.AutomationRuleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AutomationRulePayload>
          }
          aggregate: {
            args: Prisma.AutomationRuleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAutomationRule>
          }
          groupBy: {
            args: Prisma.AutomationRuleGroupByArgs<ExtArgs>
            result: $Utils.Optional<AutomationRuleGroupByOutputType>[]
          }
          count: {
            args: Prisma.AutomationRuleCountArgs<ExtArgs>
            result: $Utils.Optional<AutomationRuleCountAggregateOutputType> | number
          }
        }
      }
      DefaultReplyConfig: {
        payload: Prisma.$DefaultReplyConfigPayload<ExtArgs>
        fields: Prisma.DefaultReplyConfigFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DefaultReplyConfigFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DefaultReplyConfigFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>
          }
          findFirst: {
            args: Prisma.DefaultReplyConfigFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DefaultReplyConfigFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>
          }
          findMany: {
            args: Prisma.DefaultReplyConfigFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>[]
          }
          create: {
            args: Prisma.DefaultReplyConfigCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>
          }
          createMany: {
            args: Prisma.DefaultReplyConfigCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DefaultReplyConfigCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>[]
          }
          delete: {
            args: Prisma.DefaultReplyConfigDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>
          }
          update: {
            args: Prisma.DefaultReplyConfigUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>
          }
          deleteMany: {
            args: Prisma.DefaultReplyConfigDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DefaultReplyConfigUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DefaultReplyConfigUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>[]
          }
          upsert: {
            args: Prisma.DefaultReplyConfigUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyConfigPayload>
          }
          aggregate: {
            args: Prisma.DefaultReplyConfigAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDefaultReplyConfig>
          }
          groupBy: {
            args: Prisma.DefaultReplyConfigGroupByArgs<ExtArgs>
            result: $Utils.Optional<DefaultReplyConfigGroupByOutputType>[]
          }
          count: {
            args: Prisma.DefaultReplyConfigCountArgs<ExtArgs>
            result: $Utils.Optional<DefaultReplyConfigCountAggregateOutputType> | number
          }
        }
      }
      DefaultReplyRecipientState: {
        payload: Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>
        fields: Prisma.DefaultReplyRecipientStateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DefaultReplyRecipientStateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DefaultReplyRecipientStateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>
          }
          findFirst: {
            args: Prisma.DefaultReplyRecipientStateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DefaultReplyRecipientStateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>
          }
          findMany: {
            args: Prisma.DefaultReplyRecipientStateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>[]
          }
          create: {
            args: Prisma.DefaultReplyRecipientStateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>
          }
          createMany: {
            args: Prisma.DefaultReplyRecipientStateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DefaultReplyRecipientStateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>[]
          }
          delete: {
            args: Prisma.DefaultReplyRecipientStateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>
          }
          update: {
            args: Prisma.DefaultReplyRecipientStateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>
          }
          deleteMany: {
            args: Prisma.DefaultReplyRecipientStateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DefaultReplyRecipientStateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DefaultReplyRecipientStateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>[]
          }
          upsert: {
            args: Prisma.DefaultReplyRecipientStateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DefaultReplyRecipientStatePayload>
          }
          aggregate: {
            args: Prisma.DefaultReplyRecipientStateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDefaultReplyRecipientState>
          }
          groupBy: {
            args: Prisma.DefaultReplyRecipientStateGroupByArgs<ExtArgs>
            result: $Utils.Optional<DefaultReplyRecipientStateGroupByOutputType>[]
          }
          count: {
            args: Prisma.DefaultReplyRecipientStateCountArgs<ExtArgs>
            result: $Utils.Optional<DefaultReplyRecipientStateCountAggregateOutputType> | number
          }
        }
      }
      WebhookEvent: {
        payload: Prisma.$WebhookEventPayload<ExtArgs>
        fields: Prisma.WebhookEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WebhookEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WebhookEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          findFirst: {
            args: Prisma.WebhookEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WebhookEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          findMany: {
            args: Prisma.WebhookEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          create: {
            args: Prisma.WebhookEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          createMany: {
            args: Prisma.WebhookEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WebhookEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          delete: {
            args: Prisma.WebhookEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          update: {
            args: Prisma.WebhookEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          deleteMany: {
            args: Prisma.WebhookEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WebhookEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WebhookEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>[]
          }
          upsert: {
            args: Prisma.WebhookEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WebhookEventPayload>
          }
          aggregate: {
            args: Prisma.WebhookEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWebhookEvent>
          }
          groupBy: {
            args: Prisma.WebhookEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<WebhookEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.WebhookEventCountArgs<ExtArgs>
            result: $Utils.Optional<WebhookEventCountAggregateOutputType> | number
          }
        }
      }
      ExecutionLog: {
        payload: Prisma.$ExecutionLogPayload<ExtArgs>
        fields: Prisma.ExecutionLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExecutionLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExecutionLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>
          }
          findFirst: {
            args: Prisma.ExecutionLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExecutionLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>
          }
          findMany: {
            args: Prisma.ExecutionLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>[]
          }
          create: {
            args: Prisma.ExecutionLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>
          }
          createMany: {
            args: Prisma.ExecutionLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExecutionLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>[]
          }
          delete: {
            args: Prisma.ExecutionLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>
          }
          update: {
            args: Prisma.ExecutionLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>
          }
          deleteMany: {
            args: Prisma.ExecutionLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExecutionLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExecutionLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>[]
          }
          upsert: {
            args: Prisma.ExecutionLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExecutionLogPayload>
          }
          aggregate: {
            args: Prisma.ExecutionLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExecutionLog>
          }
          groupBy: {
            args: Prisma.ExecutionLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExecutionLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExecutionLogCountArgs<ExtArgs>
            result: $Utils.Optional<ExecutionLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    instagramOAuthState?: InstagramOAuthStateOmit
    instagramAccount?: InstagramAccountOmit
    automationRule?: AutomationRuleOmit
    defaultReplyConfig?: DefaultReplyConfigOmit
    defaultReplyRecipientState?: DefaultReplyRecipientStateOmit
    webhookEvent?: WebhookEventOmit
    executionLog?: ExecutionLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    instagramAccounts: number
    instagramOAuthStates: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccounts?: boolean | UserCountOutputTypeCountInstagramAccountsArgs
    instagramOAuthStates?: boolean | UserCountOutputTypeCountInstagramOAuthStatesArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountInstagramAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstagramAccountWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountInstagramOAuthStatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstagramOAuthStateWhereInput
  }


  /**
   * Count Type InstagramAccountCountOutputType
   */

  export type InstagramAccountCountOutputType = {
    automationRules: number
    defaultReplyStates: number
    webhookEvents: number
    executionLogs: number
  }

  export type InstagramAccountCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    automationRules?: boolean | InstagramAccountCountOutputTypeCountAutomationRulesArgs
    defaultReplyStates?: boolean | InstagramAccountCountOutputTypeCountDefaultReplyStatesArgs
    webhookEvents?: boolean | InstagramAccountCountOutputTypeCountWebhookEventsArgs
    executionLogs?: boolean | InstagramAccountCountOutputTypeCountExecutionLogsArgs
  }

  // Custom InputTypes
  /**
   * InstagramAccountCountOutputType without action
   */
  export type InstagramAccountCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccountCountOutputType
     */
    select?: InstagramAccountCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InstagramAccountCountOutputType without action
   */
  export type InstagramAccountCountOutputTypeCountAutomationRulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AutomationRuleWhereInput
  }

  /**
   * InstagramAccountCountOutputType without action
   */
  export type InstagramAccountCountOutputTypeCountDefaultReplyStatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DefaultReplyRecipientStateWhereInput
  }

  /**
   * InstagramAccountCountOutputType without action
   */
  export type InstagramAccountCountOutputTypeCountWebhookEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebhookEventWhereInput
  }

  /**
   * InstagramAccountCountOutputType without action
   */
  export type InstagramAccountCountOutputTypeCountExecutionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExecutionLogWhereInput
  }


  /**
   * Count Type AutomationRuleCountOutputType
   */

  export type AutomationRuleCountOutputType = {
    executionLogs: number
  }

  export type AutomationRuleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    executionLogs?: boolean | AutomationRuleCountOutputTypeCountExecutionLogsArgs
  }

  // Custom InputTypes
  /**
   * AutomationRuleCountOutputType without action
   */
  export type AutomationRuleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRuleCountOutputType
     */
    select?: AutomationRuleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AutomationRuleCountOutputType without action
   */
  export type AutomationRuleCountOutputTypeCountExecutionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExecutionLogWhereInput
  }


  /**
   * Count Type DefaultReplyConfigCountOutputType
   */

  export type DefaultReplyConfigCountOutputType = {
    executionLogs: number
  }

  export type DefaultReplyConfigCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    executionLogs?: boolean | DefaultReplyConfigCountOutputTypeCountExecutionLogsArgs
  }

  // Custom InputTypes
  /**
   * DefaultReplyConfigCountOutputType without action
   */
  export type DefaultReplyConfigCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfigCountOutputType
     */
    select?: DefaultReplyConfigCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DefaultReplyConfigCountOutputType without action
   */
  export type DefaultReplyConfigCountOutputTypeCountExecutionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExecutionLogWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    clerkUserId: string | null
    primaryEmail: string | null
    displayName: string | null
    avatarUrl: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    clerkUserId: string | null
    primaryEmail: string | null
    displayName: string | null
    avatarUrl: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    clerkUserId: number
    primaryEmail: number
    displayName: number
    avatarUrl: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    clerkUserId?: true
    primaryEmail?: true
    displayName?: true
    avatarUrl?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    clerkUserId?: true
    primaryEmail?: true
    displayName?: true
    avatarUrl?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    clerkUserId?: true
    primaryEmail?: true
    displayName?: true
    avatarUrl?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    clerkUserId: string
    primaryEmail: string | null
    displayName: string | null
    avatarUrl: string | null
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clerkUserId?: boolean
    primaryEmail?: boolean
    displayName?: boolean
    avatarUrl?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccounts?: boolean | User$instagramAccountsArgs<ExtArgs>
    instagramOAuthStates?: boolean | User$instagramOAuthStatesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clerkUserId?: boolean
    primaryEmail?: boolean
    displayName?: boolean
    avatarUrl?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    clerkUserId?: boolean
    primaryEmail?: boolean
    displayName?: boolean
    avatarUrl?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    clerkUserId?: boolean
    primaryEmail?: boolean
    displayName?: boolean
    avatarUrl?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "clerkUserId" | "primaryEmail" | "displayName" | "avatarUrl" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccounts?: boolean | User$instagramAccountsArgs<ExtArgs>
    instagramOAuthStates?: boolean | User$instagramOAuthStatesArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      instagramAccounts: Prisma.$InstagramAccountPayload<ExtArgs>[]
      instagramOAuthStates: Prisma.$InstagramOAuthStatePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      clerkUserId: string
      primaryEmail: string | null
      displayName: string | null
      avatarUrl: string | null
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    instagramAccounts<T extends User$instagramAccountsArgs<ExtArgs> = {}>(args?: Subset<T, User$instagramAccountsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    instagramOAuthStates<T extends User$instagramOAuthStatesArgs<ExtArgs> = {}>(args?: Subset<T, User$instagramOAuthStatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly clerkUserId: FieldRef<"User", 'String'>
    readonly primaryEmail: FieldRef<"User", 'String'>
    readonly displayName: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly deletedAt: FieldRef<"User", 'DateTime'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.instagramAccounts
   */
  export type User$instagramAccountsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    where?: InstagramAccountWhereInput
    orderBy?: InstagramAccountOrderByWithRelationInput | InstagramAccountOrderByWithRelationInput[]
    cursor?: InstagramAccountWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InstagramAccountScalarFieldEnum | InstagramAccountScalarFieldEnum[]
  }

  /**
   * User.instagramOAuthStates
   */
  export type User$instagramOAuthStatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    where?: InstagramOAuthStateWhereInput
    orderBy?: InstagramOAuthStateOrderByWithRelationInput | InstagramOAuthStateOrderByWithRelationInput[]
    cursor?: InstagramOAuthStateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InstagramOAuthStateScalarFieldEnum | InstagramOAuthStateScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model InstagramOAuthState
   */

  export type AggregateInstagramOAuthState = {
    _count: InstagramOAuthStateCountAggregateOutputType | null
    _min: InstagramOAuthStateMinAggregateOutputType | null
    _max: InstagramOAuthStateMaxAggregateOutputType | null
  }

  export type InstagramOAuthStateMinAggregateOutputType = {
    id: string | null
    userId: string | null
    stateHash: string | null
    returnRoute: string | null
    accountId: string | null
    expiresAt: Date | null
    consumedAt: Date | null
    createdAt: Date | null
  }

  export type InstagramOAuthStateMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    stateHash: string | null
    returnRoute: string | null
    accountId: string | null
    expiresAt: Date | null
    consumedAt: Date | null
    createdAt: Date | null
  }

  export type InstagramOAuthStateCountAggregateOutputType = {
    id: number
    userId: number
    stateHash: number
    returnRoute: number
    accountId: number
    expiresAt: number
    consumedAt: number
    createdAt: number
    _all: number
  }


  export type InstagramOAuthStateMinAggregateInputType = {
    id?: true
    userId?: true
    stateHash?: true
    returnRoute?: true
    accountId?: true
    expiresAt?: true
    consumedAt?: true
    createdAt?: true
  }

  export type InstagramOAuthStateMaxAggregateInputType = {
    id?: true
    userId?: true
    stateHash?: true
    returnRoute?: true
    accountId?: true
    expiresAt?: true
    consumedAt?: true
    createdAt?: true
  }

  export type InstagramOAuthStateCountAggregateInputType = {
    id?: true
    userId?: true
    stateHash?: true
    returnRoute?: true
    accountId?: true
    expiresAt?: true
    consumedAt?: true
    createdAt?: true
    _all?: true
  }

  export type InstagramOAuthStateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InstagramOAuthState to aggregate.
     */
    where?: InstagramOAuthStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstagramOAuthStates to fetch.
     */
    orderBy?: InstagramOAuthStateOrderByWithRelationInput | InstagramOAuthStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InstagramOAuthStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstagramOAuthStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstagramOAuthStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InstagramOAuthStates
    **/
    _count?: true | InstagramOAuthStateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InstagramOAuthStateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InstagramOAuthStateMaxAggregateInputType
  }

  export type GetInstagramOAuthStateAggregateType<T extends InstagramOAuthStateAggregateArgs> = {
        [P in keyof T & keyof AggregateInstagramOAuthState]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInstagramOAuthState[P]>
      : GetScalarType<T[P], AggregateInstagramOAuthState[P]>
  }




  export type InstagramOAuthStateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstagramOAuthStateWhereInput
    orderBy?: InstagramOAuthStateOrderByWithAggregationInput | InstagramOAuthStateOrderByWithAggregationInput[]
    by: InstagramOAuthStateScalarFieldEnum[] | InstagramOAuthStateScalarFieldEnum
    having?: InstagramOAuthStateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InstagramOAuthStateCountAggregateInputType | true
    _min?: InstagramOAuthStateMinAggregateInputType
    _max?: InstagramOAuthStateMaxAggregateInputType
  }

  export type InstagramOAuthStateGroupByOutputType = {
    id: string
    userId: string
    stateHash: string
    returnRoute: string
    accountId: string | null
    expiresAt: Date
    consumedAt: Date | null
    createdAt: Date
    _count: InstagramOAuthStateCountAggregateOutputType | null
    _min: InstagramOAuthStateMinAggregateOutputType | null
    _max: InstagramOAuthStateMaxAggregateOutputType | null
  }

  type GetInstagramOAuthStateGroupByPayload<T extends InstagramOAuthStateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InstagramOAuthStateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InstagramOAuthStateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InstagramOAuthStateGroupByOutputType[P]>
            : GetScalarType<T[P], InstagramOAuthStateGroupByOutputType[P]>
        }
      >
    >


  export type InstagramOAuthStateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    stateHash?: boolean
    returnRoute?: boolean
    accountId?: boolean
    expiresAt?: boolean
    consumedAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instagramOAuthState"]>

  export type InstagramOAuthStateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    stateHash?: boolean
    returnRoute?: boolean
    accountId?: boolean
    expiresAt?: boolean
    consumedAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instagramOAuthState"]>

  export type InstagramOAuthStateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    stateHash?: boolean
    returnRoute?: boolean
    accountId?: boolean
    expiresAt?: boolean
    consumedAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instagramOAuthState"]>

  export type InstagramOAuthStateSelectScalar = {
    id?: boolean
    userId?: boolean
    stateHash?: boolean
    returnRoute?: boolean
    accountId?: boolean
    expiresAt?: boolean
    consumedAt?: boolean
    createdAt?: boolean
  }

  export type InstagramOAuthStateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "stateHash" | "returnRoute" | "accountId" | "expiresAt" | "consumedAt" | "createdAt", ExtArgs["result"]["instagramOAuthState"]>
  export type InstagramOAuthStateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type InstagramOAuthStateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type InstagramOAuthStateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $InstagramOAuthStatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InstagramOAuthState"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      stateHash: string
      returnRoute: string
      accountId: string | null
      expiresAt: Date
      consumedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["instagramOAuthState"]>
    composites: {}
  }

  type InstagramOAuthStateGetPayload<S extends boolean | null | undefined | InstagramOAuthStateDefaultArgs> = $Result.GetResult<Prisma.$InstagramOAuthStatePayload, S>

  type InstagramOAuthStateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InstagramOAuthStateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InstagramOAuthStateCountAggregateInputType | true
    }

  export interface InstagramOAuthStateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InstagramOAuthState'], meta: { name: 'InstagramOAuthState' } }
    /**
     * Find zero or one InstagramOAuthState that matches the filter.
     * @param {InstagramOAuthStateFindUniqueArgs} args - Arguments to find a InstagramOAuthState
     * @example
     * // Get one InstagramOAuthState
     * const instagramOAuthState = await prisma.instagramOAuthState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InstagramOAuthStateFindUniqueArgs>(args: SelectSubset<T, InstagramOAuthStateFindUniqueArgs<ExtArgs>>): Prisma__InstagramOAuthStateClient<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InstagramOAuthState that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InstagramOAuthStateFindUniqueOrThrowArgs} args - Arguments to find a InstagramOAuthState
     * @example
     * // Get one InstagramOAuthState
     * const instagramOAuthState = await prisma.instagramOAuthState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InstagramOAuthStateFindUniqueOrThrowArgs>(args: SelectSubset<T, InstagramOAuthStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InstagramOAuthStateClient<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InstagramOAuthState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramOAuthStateFindFirstArgs} args - Arguments to find a InstagramOAuthState
     * @example
     * // Get one InstagramOAuthState
     * const instagramOAuthState = await prisma.instagramOAuthState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InstagramOAuthStateFindFirstArgs>(args?: SelectSubset<T, InstagramOAuthStateFindFirstArgs<ExtArgs>>): Prisma__InstagramOAuthStateClient<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InstagramOAuthState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramOAuthStateFindFirstOrThrowArgs} args - Arguments to find a InstagramOAuthState
     * @example
     * // Get one InstagramOAuthState
     * const instagramOAuthState = await prisma.instagramOAuthState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InstagramOAuthStateFindFirstOrThrowArgs>(args?: SelectSubset<T, InstagramOAuthStateFindFirstOrThrowArgs<ExtArgs>>): Prisma__InstagramOAuthStateClient<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InstagramOAuthStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramOAuthStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InstagramOAuthStates
     * const instagramOAuthStates = await prisma.instagramOAuthState.findMany()
     * 
     * // Get first 10 InstagramOAuthStates
     * const instagramOAuthStates = await prisma.instagramOAuthState.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const instagramOAuthStateWithIdOnly = await prisma.instagramOAuthState.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InstagramOAuthStateFindManyArgs>(args?: SelectSubset<T, InstagramOAuthStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InstagramOAuthState.
     * @param {InstagramOAuthStateCreateArgs} args - Arguments to create a InstagramOAuthState.
     * @example
     * // Create one InstagramOAuthState
     * const InstagramOAuthState = await prisma.instagramOAuthState.create({
     *   data: {
     *     // ... data to create a InstagramOAuthState
     *   }
     * })
     * 
     */
    create<T extends InstagramOAuthStateCreateArgs>(args: SelectSubset<T, InstagramOAuthStateCreateArgs<ExtArgs>>): Prisma__InstagramOAuthStateClient<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InstagramOAuthStates.
     * @param {InstagramOAuthStateCreateManyArgs} args - Arguments to create many InstagramOAuthStates.
     * @example
     * // Create many InstagramOAuthStates
     * const instagramOAuthState = await prisma.instagramOAuthState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InstagramOAuthStateCreateManyArgs>(args?: SelectSubset<T, InstagramOAuthStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InstagramOAuthStates and returns the data saved in the database.
     * @param {InstagramOAuthStateCreateManyAndReturnArgs} args - Arguments to create many InstagramOAuthStates.
     * @example
     * // Create many InstagramOAuthStates
     * const instagramOAuthState = await prisma.instagramOAuthState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InstagramOAuthStates and only return the `id`
     * const instagramOAuthStateWithIdOnly = await prisma.instagramOAuthState.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InstagramOAuthStateCreateManyAndReturnArgs>(args?: SelectSubset<T, InstagramOAuthStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InstagramOAuthState.
     * @param {InstagramOAuthStateDeleteArgs} args - Arguments to delete one InstagramOAuthState.
     * @example
     * // Delete one InstagramOAuthState
     * const InstagramOAuthState = await prisma.instagramOAuthState.delete({
     *   where: {
     *     // ... filter to delete one InstagramOAuthState
     *   }
     * })
     * 
     */
    delete<T extends InstagramOAuthStateDeleteArgs>(args: SelectSubset<T, InstagramOAuthStateDeleteArgs<ExtArgs>>): Prisma__InstagramOAuthStateClient<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InstagramOAuthState.
     * @param {InstagramOAuthStateUpdateArgs} args - Arguments to update one InstagramOAuthState.
     * @example
     * // Update one InstagramOAuthState
     * const instagramOAuthState = await prisma.instagramOAuthState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InstagramOAuthStateUpdateArgs>(args: SelectSubset<T, InstagramOAuthStateUpdateArgs<ExtArgs>>): Prisma__InstagramOAuthStateClient<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InstagramOAuthStates.
     * @param {InstagramOAuthStateDeleteManyArgs} args - Arguments to filter InstagramOAuthStates to delete.
     * @example
     * // Delete a few InstagramOAuthStates
     * const { count } = await prisma.instagramOAuthState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InstagramOAuthStateDeleteManyArgs>(args?: SelectSubset<T, InstagramOAuthStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InstagramOAuthStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramOAuthStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InstagramOAuthStates
     * const instagramOAuthState = await prisma.instagramOAuthState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InstagramOAuthStateUpdateManyArgs>(args: SelectSubset<T, InstagramOAuthStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InstagramOAuthStates and returns the data updated in the database.
     * @param {InstagramOAuthStateUpdateManyAndReturnArgs} args - Arguments to update many InstagramOAuthStates.
     * @example
     * // Update many InstagramOAuthStates
     * const instagramOAuthState = await prisma.instagramOAuthState.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InstagramOAuthStates and only return the `id`
     * const instagramOAuthStateWithIdOnly = await prisma.instagramOAuthState.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InstagramOAuthStateUpdateManyAndReturnArgs>(args: SelectSubset<T, InstagramOAuthStateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InstagramOAuthState.
     * @param {InstagramOAuthStateUpsertArgs} args - Arguments to update or create a InstagramOAuthState.
     * @example
     * // Update or create a InstagramOAuthState
     * const instagramOAuthState = await prisma.instagramOAuthState.upsert({
     *   create: {
     *     // ... data to create a InstagramOAuthState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InstagramOAuthState we want to update
     *   }
     * })
     */
    upsert<T extends InstagramOAuthStateUpsertArgs>(args: SelectSubset<T, InstagramOAuthStateUpsertArgs<ExtArgs>>): Prisma__InstagramOAuthStateClient<$Result.GetResult<Prisma.$InstagramOAuthStatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InstagramOAuthStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramOAuthStateCountArgs} args - Arguments to filter InstagramOAuthStates to count.
     * @example
     * // Count the number of InstagramOAuthStates
     * const count = await prisma.instagramOAuthState.count({
     *   where: {
     *     // ... the filter for the InstagramOAuthStates we want to count
     *   }
     * })
    **/
    count<T extends InstagramOAuthStateCountArgs>(
      args?: Subset<T, InstagramOAuthStateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InstagramOAuthStateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InstagramOAuthState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramOAuthStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InstagramOAuthStateAggregateArgs>(args: Subset<T, InstagramOAuthStateAggregateArgs>): Prisma.PrismaPromise<GetInstagramOAuthStateAggregateType<T>>

    /**
     * Group by InstagramOAuthState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramOAuthStateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InstagramOAuthStateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InstagramOAuthStateGroupByArgs['orderBy'] }
        : { orderBy?: InstagramOAuthStateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InstagramOAuthStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInstagramOAuthStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InstagramOAuthState model
   */
  readonly fields: InstagramOAuthStateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InstagramOAuthState.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InstagramOAuthStateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InstagramOAuthState model
   */
  interface InstagramOAuthStateFieldRefs {
    readonly id: FieldRef<"InstagramOAuthState", 'String'>
    readonly userId: FieldRef<"InstagramOAuthState", 'String'>
    readonly stateHash: FieldRef<"InstagramOAuthState", 'String'>
    readonly returnRoute: FieldRef<"InstagramOAuthState", 'String'>
    readonly accountId: FieldRef<"InstagramOAuthState", 'String'>
    readonly expiresAt: FieldRef<"InstagramOAuthState", 'DateTime'>
    readonly consumedAt: FieldRef<"InstagramOAuthState", 'DateTime'>
    readonly createdAt: FieldRef<"InstagramOAuthState", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InstagramOAuthState findUnique
   */
  export type InstagramOAuthStateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * Filter, which InstagramOAuthState to fetch.
     */
    where: InstagramOAuthStateWhereUniqueInput
  }

  /**
   * InstagramOAuthState findUniqueOrThrow
   */
  export type InstagramOAuthStateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * Filter, which InstagramOAuthState to fetch.
     */
    where: InstagramOAuthStateWhereUniqueInput
  }

  /**
   * InstagramOAuthState findFirst
   */
  export type InstagramOAuthStateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * Filter, which InstagramOAuthState to fetch.
     */
    where?: InstagramOAuthStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstagramOAuthStates to fetch.
     */
    orderBy?: InstagramOAuthStateOrderByWithRelationInput | InstagramOAuthStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InstagramOAuthStates.
     */
    cursor?: InstagramOAuthStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstagramOAuthStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstagramOAuthStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InstagramOAuthStates.
     */
    distinct?: InstagramOAuthStateScalarFieldEnum | InstagramOAuthStateScalarFieldEnum[]
  }

  /**
   * InstagramOAuthState findFirstOrThrow
   */
  export type InstagramOAuthStateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * Filter, which InstagramOAuthState to fetch.
     */
    where?: InstagramOAuthStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstagramOAuthStates to fetch.
     */
    orderBy?: InstagramOAuthStateOrderByWithRelationInput | InstagramOAuthStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InstagramOAuthStates.
     */
    cursor?: InstagramOAuthStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstagramOAuthStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstagramOAuthStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InstagramOAuthStates.
     */
    distinct?: InstagramOAuthStateScalarFieldEnum | InstagramOAuthStateScalarFieldEnum[]
  }

  /**
   * InstagramOAuthState findMany
   */
  export type InstagramOAuthStateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * Filter, which InstagramOAuthStates to fetch.
     */
    where?: InstagramOAuthStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstagramOAuthStates to fetch.
     */
    orderBy?: InstagramOAuthStateOrderByWithRelationInput | InstagramOAuthStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InstagramOAuthStates.
     */
    cursor?: InstagramOAuthStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstagramOAuthStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstagramOAuthStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InstagramOAuthStates.
     */
    distinct?: InstagramOAuthStateScalarFieldEnum | InstagramOAuthStateScalarFieldEnum[]
  }

  /**
   * InstagramOAuthState create
   */
  export type InstagramOAuthStateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * The data needed to create a InstagramOAuthState.
     */
    data: XOR<InstagramOAuthStateCreateInput, InstagramOAuthStateUncheckedCreateInput>
  }

  /**
   * InstagramOAuthState createMany
   */
  export type InstagramOAuthStateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InstagramOAuthStates.
     */
    data: InstagramOAuthStateCreateManyInput | InstagramOAuthStateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InstagramOAuthState createManyAndReturn
   */
  export type InstagramOAuthStateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * The data used to create many InstagramOAuthStates.
     */
    data: InstagramOAuthStateCreateManyInput | InstagramOAuthStateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InstagramOAuthState update
   */
  export type InstagramOAuthStateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * The data needed to update a InstagramOAuthState.
     */
    data: XOR<InstagramOAuthStateUpdateInput, InstagramOAuthStateUncheckedUpdateInput>
    /**
     * Choose, which InstagramOAuthState to update.
     */
    where: InstagramOAuthStateWhereUniqueInput
  }

  /**
   * InstagramOAuthState updateMany
   */
  export type InstagramOAuthStateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InstagramOAuthStates.
     */
    data: XOR<InstagramOAuthStateUpdateManyMutationInput, InstagramOAuthStateUncheckedUpdateManyInput>
    /**
     * Filter which InstagramOAuthStates to update
     */
    where?: InstagramOAuthStateWhereInput
    /**
     * Limit how many InstagramOAuthStates to update.
     */
    limit?: number
  }

  /**
   * InstagramOAuthState updateManyAndReturn
   */
  export type InstagramOAuthStateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * The data used to update InstagramOAuthStates.
     */
    data: XOR<InstagramOAuthStateUpdateManyMutationInput, InstagramOAuthStateUncheckedUpdateManyInput>
    /**
     * Filter which InstagramOAuthStates to update
     */
    where?: InstagramOAuthStateWhereInput
    /**
     * Limit how many InstagramOAuthStates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InstagramOAuthState upsert
   */
  export type InstagramOAuthStateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * The filter to search for the InstagramOAuthState to update in case it exists.
     */
    where: InstagramOAuthStateWhereUniqueInput
    /**
     * In case the InstagramOAuthState found by the `where` argument doesn't exist, create a new InstagramOAuthState with this data.
     */
    create: XOR<InstagramOAuthStateCreateInput, InstagramOAuthStateUncheckedCreateInput>
    /**
     * In case the InstagramOAuthState was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InstagramOAuthStateUpdateInput, InstagramOAuthStateUncheckedUpdateInput>
  }

  /**
   * InstagramOAuthState delete
   */
  export type InstagramOAuthStateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
    /**
     * Filter which InstagramOAuthState to delete.
     */
    where: InstagramOAuthStateWhereUniqueInput
  }

  /**
   * InstagramOAuthState deleteMany
   */
  export type InstagramOAuthStateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InstagramOAuthStates to delete
     */
    where?: InstagramOAuthStateWhereInput
    /**
     * Limit how many InstagramOAuthStates to delete.
     */
    limit?: number
  }

  /**
   * InstagramOAuthState without action
   */
  export type InstagramOAuthStateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramOAuthState
     */
    select?: InstagramOAuthStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramOAuthState
     */
    omit?: InstagramOAuthStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramOAuthStateInclude<ExtArgs> | null
  }


  /**
   * Model InstagramAccount
   */

  export type AggregateInstagramAccount = {
    _count: InstagramAccountCountAggregateOutputType | null
    _avg: InstagramAccountAvgAggregateOutputType | null
    _sum: InstagramAccountSumAggregateOutputType | null
    _min: InstagramAccountMinAggregateOutputType | null
    _max: InstagramAccountMaxAggregateOutputType | null
  }

  export type InstagramAccountAvgAggregateOutputType = {
    tokenKeyVersion: number | null
  }

  export type InstagramAccountSumAggregateOutputType = {
    tokenKeyVersion: number | null
  }

  export type InstagramAccountMinAggregateOutputType = {
    id: string | null
    userId: string | null
    instagramUserId: string | null
    instagramWebhookUserId: string | null
    username: string | null
    tokenCiphertext: string | null
    tokenIv: string | null
    tokenAuthTag: string | null
    tokenKeyVersion: number | null
    tokenExpiresAt: Date | null
    connectionStatus: $Enums.InstagramConnectionStatus | null
    connectedAt: Date | null
    lastValidatedAt: Date | null
    disconnectedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InstagramAccountMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    instagramUserId: string | null
    instagramWebhookUserId: string | null
    username: string | null
    tokenCiphertext: string | null
    tokenIv: string | null
    tokenAuthTag: string | null
    tokenKeyVersion: number | null
    tokenExpiresAt: Date | null
    connectionStatus: $Enums.InstagramConnectionStatus | null
    connectedAt: Date | null
    lastValidatedAt: Date | null
    disconnectedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InstagramAccountCountAggregateOutputType = {
    id: number
    userId: number
    instagramUserId: number
    instagramWebhookUserId: number
    username: number
    tokenCiphertext: number
    tokenIv: number
    tokenAuthTag: number
    tokenKeyVersion: number
    tokenExpiresAt: number
    tokenScopes: number
    connectionStatus: number
    connectedAt: number
    lastValidatedAt: number
    disconnectedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InstagramAccountAvgAggregateInputType = {
    tokenKeyVersion?: true
  }

  export type InstagramAccountSumAggregateInputType = {
    tokenKeyVersion?: true
  }

  export type InstagramAccountMinAggregateInputType = {
    id?: true
    userId?: true
    instagramUserId?: true
    instagramWebhookUserId?: true
    username?: true
    tokenCiphertext?: true
    tokenIv?: true
    tokenAuthTag?: true
    tokenKeyVersion?: true
    tokenExpiresAt?: true
    connectionStatus?: true
    connectedAt?: true
    lastValidatedAt?: true
    disconnectedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InstagramAccountMaxAggregateInputType = {
    id?: true
    userId?: true
    instagramUserId?: true
    instagramWebhookUserId?: true
    username?: true
    tokenCiphertext?: true
    tokenIv?: true
    tokenAuthTag?: true
    tokenKeyVersion?: true
    tokenExpiresAt?: true
    connectionStatus?: true
    connectedAt?: true
    lastValidatedAt?: true
    disconnectedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InstagramAccountCountAggregateInputType = {
    id?: true
    userId?: true
    instagramUserId?: true
    instagramWebhookUserId?: true
    username?: true
    tokenCiphertext?: true
    tokenIv?: true
    tokenAuthTag?: true
    tokenKeyVersion?: true
    tokenExpiresAt?: true
    tokenScopes?: true
    connectionStatus?: true
    connectedAt?: true
    lastValidatedAt?: true
    disconnectedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InstagramAccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InstagramAccount to aggregate.
     */
    where?: InstagramAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstagramAccounts to fetch.
     */
    orderBy?: InstagramAccountOrderByWithRelationInput | InstagramAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InstagramAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstagramAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstagramAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InstagramAccounts
    **/
    _count?: true | InstagramAccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InstagramAccountAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InstagramAccountSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InstagramAccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InstagramAccountMaxAggregateInputType
  }

  export type GetInstagramAccountAggregateType<T extends InstagramAccountAggregateArgs> = {
        [P in keyof T & keyof AggregateInstagramAccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInstagramAccount[P]>
      : GetScalarType<T[P], AggregateInstagramAccount[P]>
  }




  export type InstagramAccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstagramAccountWhereInput
    orderBy?: InstagramAccountOrderByWithAggregationInput | InstagramAccountOrderByWithAggregationInput[]
    by: InstagramAccountScalarFieldEnum[] | InstagramAccountScalarFieldEnum
    having?: InstagramAccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InstagramAccountCountAggregateInputType | true
    _avg?: InstagramAccountAvgAggregateInputType
    _sum?: InstagramAccountSumAggregateInputType
    _min?: InstagramAccountMinAggregateInputType
    _max?: InstagramAccountMaxAggregateInputType
  }

  export type InstagramAccountGroupByOutputType = {
    id: string
    userId: string
    instagramUserId: string
    instagramWebhookUserId: string | null
    username: string
    tokenCiphertext: string | null
    tokenIv: string | null
    tokenAuthTag: string | null
    tokenKeyVersion: number | null
    tokenExpiresAt: Date | null
    tokenScopes: string[]
    connectionStatus: $Enums.InstagramConnectionStatus
    connectedAt: Date
    lastValidatedAt: Date | null
    disconnectedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: InstagramAccountCountAggregateOutputType | null
    _avg: InstagramAccountAvgAggregateOutputType | null
    _sum: InstagramAccountSumAggregateOutputType | null
    _min: InstagramAccountMinAggregateOutputType | null
    _max: InstagramAccountMaxAggregateOutputType | null
  }

  type GetInstagramAccountGroupByPayload<T extends InstagramAccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InstagramAccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InstagramAccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InstagramAccountGroupByOutputType[P]>
            : GetScalarType<T[P], InstagramAccountGroupByOutputType[P]>
        }
      >
    >


  export type InstagramAccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    instagramUserId?: boolean
    instagramWebhookUserId?: boolean
    username?: boolean
    tokenCiphertext?: boolean
    tokenIv?: boolean
    tokenAuthTag?: boolean
    tokenKeyVersion?: boolean
    tokenExpiresAt?: boolean
    tokenScopes?: boolean
    connectionStatus?: boolean
    connectedAt?: boolean
    lastValidatedAt?: boolean
    disconnectedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    automationRules?: boolean | InstagramAccount$automationRulesArgs<ExtArgs>
    defaultReplyConfig?: boolean | InstagramAccount$defaultReplyConfigArgs<ExtArgs>
    defaultReplyStates?: boolean | InstagramAccount$defaultReplyStatesArgs<ExtArgs>
    webhookEvents?: boolean | InstagramAccount$webhookEventsArgs<ExtArgs>
    executionLogs?: boolean | InstagramAccount$executionLogsArgs<ExtArgs>
    _count?: boolean | InstagramAccountCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instagramAccount"]>

  export type InstagramAccountSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    instagramUserId?: boolean
    instagramWebhookUserId?: boolean
    username?: boolean
    tokenCiphertext?: boolean
    tokenIv?: boolean
    tokenAuthTag?: boolean
    tokenKeyVersion?: boolean
    tokenExpiresAt?: boolean
    tokenScopes?: boolean
    connectionStatus?: boolean
    connectedAt?: boolean
    lastValidatedAt?: boolean
    disconnectedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instagramAccount"]>

  export type InstagramAccountSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    instagramUserId?: boolean
    instagramWebhookUserId?: boolean
    username?: boolean
    tokenCiphertext?: boolean
    tokenIv?: boolean
    tokenAuthTag?: boolean
    tokenKeyVersion?: boolean
    tokenExpiresAt?: boolean
    tokenScopes?: boolean
    connectionStatus?: boolean
    connectedAt?: boolean
    lastValidatedAt?: boolean
    disconnectedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instagramAccount"]>

  export type InstagramAccountSelectScalar = {
    id?: boolean
    userId?: boolean
    instagramUserId?: boolean
    instagramWebhookUserId?: boolean
    username?: boolean
    tokenCiphertext?: boolean
    tokenIv?: boolean
    tokenAuthTag?: boolean
    tokenKeyVersion?: boolean
    tokenExpiresAt?: boolean
    tokenScopes?: boolean
    connectionStatus?: boolean
    connectedAt?: boolean
    lastValidatedAt?: boolean
    disconnectedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InstagramAccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "instagramUserId" | "instagramWebhookUserId" | "username" | "tokenCiphertext" | "tokenIv" | "tokenAuthTag" | "tokenKeyVersion" | "tokenExpiresAt" | "tokenScopes" | "connectionStatus" | "connectedAt" | "lastValidatedAt" | "disconnectedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["instagramAccount"]>
  export type InstagramAccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    automationRules?: boolean | InstagramAccount$automationRulesArgs<ExtArgs>
    defaultReplyConfig?: boolean | InstagramAccount$defaultReplyConfigArgs<ExtArgs>
    defaultReplyStates?: boolean | InstagramAccount$defaultReplyStatesArgs<ExtArgs>
    webhookEvents?: boolean | InstagramAccount$webhookEventsArgs<ExtArgs>
    executionLogs?: boolean | InstagramAccount$executionLogsArgs<ExtArgs>
    _count?: boolean | InstagramAccountCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InstagramAccountIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type InstagramAccountIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $InstagramAccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InstagramAccount"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      automationRules: Prisma.$AutomationRulePayload<ExtArgs>[]
      defaultReplyConfig: Prisma.$DefaultReplyConfigPayload<ExtArgs> | null
      defaultReplyStates: Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>[]
      webhookEvents: Prisma.$WebhookEventPayload<ExtArgs>[]
      executionLogs: Prisma.$ExecutionLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      instagramUserId: string
      instagramWebhookUserId: string | null
      username: string
      tokenCiphertext: string | null
      tokenIv: string | null
      tokenAuthTag: string | null
      tokenKeyVersion: number | null
      tokenExpiresAt: Date | null
      tokenScopes: string[]
      connectionStatus: $Enums.InstagramConnectionStatus
      connectedAt: Date
      lastValidatedAt: Date | null
      disconnectedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["instagramAccount"]>
    composites: {}
  }

  type InstagramAccountGetPayload<S extends boolean | null | undefined | InstagramAccountDefaultArgs> = $Result.GetResult<Prisma.$InstagramAccountPayload, S>

  type InstagramAccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InstagramAccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InstagramAccountCountAggregateInputType | true
    }

  export interface InstagramAccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InstagramAccount'], meta: { name: 'InstagramAccount' } }
    /**
     * Find zero or one InstagramAccount that matches the filter.
     * @param {InstagramAccountFindUniqueArgs} args - Arguments to find a InstagramAccount
     * @example
     * // Get one InstagramAccount
     * const instagramAccount = await prisma.instagramAccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InstagramAccountFindUniqueArgs>(args: SelectSubset<T, InstagramAccountFindUniqueArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InstagramAccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InstagramAccountFindUniqueOrThrowArgs} args - Arguments to find a InstagramAccount
     * @example
     * // Get one InstagramAccount
     * const instagramAccount = await prisma.instagramAccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InstagramAccountFindUniqueOrThrowArgs>(args: SelectSubset<T, InstagramAccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InstagramAccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramAccountFindFirstArgs} args - Arguments to find a InstagramAccount
     * @example
     * // Get one InstagramAccount
     * const instagramAccount = await prisma.instagramAccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InstagramAccountFindFirstArgs>(args?: SelectSubset<T, InstagramAccountFindFirstArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InstagramAccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramAccountFindFirstOrThrowArgs} args - Arguments to find a InstagramAccount
     * @example
     * // Get one InstagramAccount
     * const instagramAccount = await prisma.instagramAccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InstagramAccountFindFirstOrThrowArgs>(args?: SelectSubset<T, InstagramAccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InstagramAccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramAccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InstagramAccounts
     * const instagramAccounts = await prisma.instagramAccount.findMany()
     * 
     * // Get first 10 InstagramAccounts
     * const instagramAccounts = await prisma.instagramAccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const instagramAccountWithIdOnly = await prisma.instagramAccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InstagramAccountFindManyArgs>(args?: SelectSubset<T, InstagramAccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InstagramAccount.
     * @param {InstagramAccountCreateArgs} args - Arguments to create a InstagramAccount.
     * @example
     * // Create one InstagramAccount
     * const InstagramAccount = await prisma.instagramAccount.create({
     *   data: {
     *     // ... data to create a InstagramAccount
     *   }
     * })
     * 
     */
    create<T extends InstagramAccountCreateArgs>(args: SelectSubset<T, InstagramAccountCreateArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InstagramAccounts.
     * @param {InstagramAccountCreateManyArgs} args - Arguments to create many InstagramAccounts.
     * @example
     * // Create many InstagramAccounts
     * const instagramAccount = await prisma.instagramAccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InstagramAccountCreateManyArgs>(args?: SelectSubset<T, InstagramAccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InstagramAccounts and returns the data saved in the database.
     * @param {InstagramAccountCreateManyAndReturnArgs} args - Arguments to create many InstagramAccounts.
     * @example
     * // Create many InstagramAccounts
     * const instagramAccount = await prisma.instagramAccount.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InstagramAccounts and only return the `id`
     * const instagramAccountWithIdOnly = await prisma.instagramAccount.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InstagramAccountCreateManyAndReturnArgs>(args?: SelectSubset<T, InstagramAccountCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InstagramAccount.
     * @param {InstagramAccountDeleteArgs} args - Arguments to delete one InstagramAccount.
     * @example
     * // Delete one InstagramAccount
     * const InstagramAccount = await prisma.instagramAccount.delete({
     *   where: {
     *     // ... filter to delete one InstagramAccount
     *   }
     * })
     * 
     */
    delete<T extends InstagramAccountDeleteArgs>(args: SelectSubset<T, InstagramAccountDeleteArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InstagramAccount.
     * @param {InstagramAccountUpdateArgs} args - Arguments to update one InstagramAccount.
     * @example
     * // Update one InstagramAccount
     * const instagramAccount = await prisma.instagramAccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InstagramAccountUpdateArgs>(args: SelectSubset<T, InstagramAccountUpdateArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InstagramAccounts.
     * @param {InstagramAccountDeleteManyArgs} args - Arguments to filter InstagramAccounts to delete.
     * @example
     * // Delete a few InstagramAccounts
     * const { count } = await prisma.instagramAccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InstagramAccountDeleteManyArgs>(args?: SelectSubset<T, InstagramAccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InstagramAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramAccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InstagramAccounts
     * const instagramAccount = await prisma.instagramAccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InstagramAccountUpdateManyArgs>(args: SelectSubset<T, InstagramAccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InstagramAccounts and returns the data updated in the database.
     * @param {InstagramAccountUpdateManyAndReturnArgs} args - Arguments to update many InstagramAccounts.
     * @example
     * // Update many InstagramAccounts
     * const instagramAccount = await prisma.instagramAccount.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InstagramAccounts and only return the `id`
     * const instagramAccountWithIdOnly = await prisma.instagramAccount.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InstagramAccountUpdateManyAndReturnArgs>(args: SelectSubset<T, InstagramAccountUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InstagramAccount.
     * @param {InstagramAccountUpsertArgs} args - Arguments to update or create a InstagramAccount.
     * @example
     * // Update or create a InstagramAccount
     * const instagramAccount = await prisma.instagramAccount.upsert({
     *   create: {
     *     // ... data to create a InstagramAccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InstagramAccount we want to update
     *   }
     * })
     */
    upsert<T extends InstagramAccountUpsertArgs>(args: SelectSubset<T, InstagramAccountUpsertArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InstagramAccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramAccountCountArgs} args - Arguments to filter InstagramAccounts to count.
     * @example
     * // Count the number of InstagramAccounts
     * const count = await prisma.instagramAccount.count({
     *   where: {
     *     // ... the filter for the InstagramAccounts we want to count
     *   }
     * })
    **/
    count<T extends InstagramAccountCountArgs>(
      args?: Subset<T, InstagramAccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InstagramAccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InstagramAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramAccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InstagramAccountAggregateArgs>(args: Subset<T, InstagramAccountAggregateArgs>): Prisma.PrismaPromise<GetInstagramAccountAggregateType<T>>

    /**
     * Group by InstagramAccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstagramAccountGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InstagramAccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InstagramAccountGroupByArgs['orderBy'] }
        : { orderBy?: InstagramAccountGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InstagramAccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInstagramAccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InstagramAccount model
   */
  readonly fields: InstagramAccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InstagramAccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InstagramAccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    automationRules<T extends InstagramAccount$automationRulesArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccount$automationRulesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    defaultReplyConfig<T extends InstagramAccount$defaultReplyConfigArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccount$defaultReplyConfigArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    defaultReplyStates<T extends InstagramAccount$defaultReplyStatesArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccount$defaultReplyStatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    webhookEvents<T extends InstagramAccount$webhookEventsArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccount$webhookEventsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    executionLogs<T extends InstagramAccount$executionLogsArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccount$executionLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InstagramAccount model
   */
  interface InstagramAccountFieldRefs {
    readonly id: FieldRef<"InstagramAccount", 'String'>
    readonly userId: FieldRef<"InstagramAccount", 'String'>
    readonly instagramUserId: FieldRef<"InstagramAccount", 'String'>
    readonly instagramWebhookUserId: FieldRef<"InstagramAccount", 'String'>
    readonly username: FieldRef<"InstagramAccount", 'String'>
    readonly tokenCiphertext: FieldRef<"InstagramAccount", 'String'>
    readonly tokenIv: FieldRef<"InstagramAccount", 'String'>
    readonly tokenAuthTag: FieldRef<"InstagramAccount", 'String'>
    readonly tokenKeyVersion: FieldRef<"InstagramAccount", 'Int'>
    readonly tokenExpiresAt: FieldRef<"InstagramAccount", 'DateTime'>
    readonly tokenScopes: FieldRef<"InstagramAccount", 'String[]'>
    readonly connectionStatus: FieldRef<"InstagramAccount", 'InstagramConnectionStatus'>
    readonly connectedAt: FieldRef<"InstagramAccount", 'DateTime'>
    readonly lastValidatedAt: FieldRef<"InstagramAccount", 'DateTime'>
    readonly disconnectedAt: FieldRef<"InstagramAccount", 'DateTime'>
    readonly createdAt: FieldRef<"InstagramAccount", 'DateTime'>
    readonly updatedAt: FieldRef<"InstagramAccount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InstagramAccount findUnique
   */
  export type InstagramAccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * Filter, which InstagramAccount to fetch.
     */
    where: InstagramAccountWhereUniqueInput
  }

  /**
   * InstagramAccount findUniqueOrThrow
   */
  export type InstagramAccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * Filter, which InstagramAccount to fetch.
     */
    where: InstagramAccountWhereUniqueInput
  }

  /**
   * InstagramAccount findFirst
   */
  export type InstagramAccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * Filter, which InstagramAccount to fetch.
     */
    where?: InstagramAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstagramAccounts to fetch.
     */
    orderBy?: InstagramAccountOrderByWithRelationInput | InstagramAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InstagramAccounts.
     */
    cursor?: InstagramAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstagramAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstagramAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InstagramAccounts.
     */
    distinct?: InstagramAccountScalarFieldEnum | InstagramAccountScalarFieldEnum[]
  }

  /**
   * InstagramAccount findFirstOrThrow
   */
  export type InstagramAccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * Filter, which InstagramAccount to fetch.
     */
    where?: InstagramAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstagramAccounts to fetch.
     */
    orderBy?: InstagramAccountOrderByWithRelationInput | InstagramAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InstagramAccounts.
     */
    cursor?: InstagramAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstagramAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstagramAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InstagramAccounts.
     */
    distinct?: InstagramAccountScalarFieldEnum | InstagramAccountScalarFieldEnum[]
  }

  /**
   * InstagramAccount findMany
   */
  export type InstagramAccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * Filter, which InstagramAccounts to fetch.
     */
    where?: InstagramAccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InstagramAccounts to fetch.
     */
    orderBy?: InstagramAccountOrderByWithRelationInput | InstagramAccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InstagramAccounts.
     */
    cursor?: InstagramAccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InstagramAccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InstagramAccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InstagramAccounts.
     */
    distinct?: InstagramAccountScalarFieldEnum | InstagramAccountScalarFieldEnum[]
  }

  /**
   * InstagramAccount create
   */
  export type InstagramAccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * The data needed to create a InstagramAccount.
     */
    data: XOR<InstagramAccountCreateInput, InstagramAccountUncheckedCreateInput>
  }

  /**
   * InstagramAccount createMany
   */
  export type InstagramAccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InstagramAccounts.
     */
    data: InstagramAccountCreateManyInput | InstagramAccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InstagramAccount createManyAndReturn
   */
  export type InstagramAccountCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * The data used to create many InstagramAccounts.
     */
    data: InstagramAccountCreateManyInput | InstagramAccountCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InstagramAccount update
   */
  export type InstagramAccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * The data needed to update a InstagramAccount.
     */
    data: XOR<InstagramAccountUpdateInput, InstagramAccountUncheckedUpdateInput>
    /**
     * Choose, which InstagramAccount to update.
     */
    where: InstagramAccountWhereUniqueInput
  }

  /**
   * InstagramAccount updateMany
   */
  export type InstagramAccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InstagramAccounts.
     */
    data: XOR<InstagramAccountUpdateManyMutationInput, InstagramAccountUncheckedUpdateManyInput>
    /**
     * Filter which InstagramAccounts to update
     */
    where?: InstagramAccountWhereInput
    /**
     * Limit how many InstagramAccounts to update.
     */
    limit?: number
  }

  /**
   * InstagramAccount updateManyAndReturn
   */
  export type InstagramAccountUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * The data used to update InstagramAccounts.
     */
    data: XOR<InstagramAccountUpdateManyMutationInput, InstagramAccountUncheckedUpdateManyInput>
    /**
     * Filter which InstagramAccounts to update
     */
    where?: InstagramAccountWhereInput
    /**
     * Limit how many InstagramAccounts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InstagramAccount upsert
   */
  export type InstagramAccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * The filter to search for the InstagramAccount to update in case it exists.
     */
    where: InstagramAccountWhereUniqueInput
    /**
     * In case the InstagramAccount found by the `where` argument doesn't exist, create a new InstagramAccount with this data.
     */
    create: XOR<InstagramAccountCreateInput, InstagramAccountUncheckedCreateInput>
    /**
     * In case the InstagramAccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InstagramAccountUpdateInput, InstagramAccountUncheckedUpdateInput>
  }

  /**
   * InstagramAccount delete
   */
  export type InstagramAccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    /**
     * Filter which InstagramAccount to delete.
     */
    where: InstagramAccountWhereUniqueInput
  }

  /**
   * InstagramAccount deleteMany
   */
  export type InstagramAccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InstagramAccounts to delete
     */
    where?: InstagramAccountWhereInput
    /**
     * Limit how many InstagramAccounts to delete.
     */
    limit?: number
  }

  /**
   * InstagramAccount.automationRules
   */
  export type InstagramAccount$automationRulesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    where?: AutomationRuleWhereInput
    orderBy?: AutomationRuleOrderByWithRelationInput | AutomationRuleOrderByWithRelationInput[]
    cursor?: AutomationRuleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AutomationRuleScalarFieldEnum | AutomationRuleScalarFieldEnum[]
  }

  /**
   * InstagramAccount.defaultReplyConfig
   */
  export type InstagramAccount$defaultReplyConfigArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    where?: DefaultReplyConfigWhereInput
  }

  /**
   * InstagramAccount.defaultReplyStates
   */
  export type InstagramAccount$defaultReplyStatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    where?: DefaultReplyRecipientStateWhereInput
    orderBy?: DefaultReplyRecipientStateOrderByWithRelationInput | DefaultReplyRecipientStateOrderByWithRelationInput[]
    cursor?: DefaultReplyRecipientStateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DefaultReplyRecipientStateScalarFieldEnum | DefaultReplyRecipientStateScalarFieldEnum[]
  }

  /**
   * InstagramAccount.webhookEvents
   */
  export type InstagramAccount$webhookEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    where?: WebhookEventWhereInput
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    cursor?: WebhookEventWhereUniqueInput
    take?: number
    skip?: number
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * InstagramAccount.executionLogs
   */
  export type InstagramAccount$executionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    where?: ExecutionLogWhereInput
    orderBy?: ExecutionLogOrderByWithRelationInput | ExecutionLogOrderByWithRelationInput[]
    cursor?: ExecutionLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExecutionLogScalarFieldEnum | ExecutionLogScalarFieldEnum[]
  }

  /**
   * InstagramAccount without action
   */
  export type InstagramAccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
  }


  /**
   * Model AutomationRule
   */

  export type AggregateAutomationRule = {
    _count: AutomationRuleCountAggregateOutputType | null
    _min: AutomationRuleMinAggregateOutputType | null
    _max: AutomationRuleMaxAggregateOutputType | null
  }

  export type AutomationRuleMinAggregateOutputType = {
    id: string | null
    instagramAccountId: string | null
    triggerType: $Enums.RuleTriggerType | null
    postId: string | null
    keyword: string | null
    keywordNormalized: string | null
    replyMessage: string | null
    linkUrl: string | null
    status: $Enums.RuleStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AutomationRuleMaxAggregateOutputType = {
    id: string | null
    instagramAccountId: string | null
    triggerType: $Enums.RuleTriggerType | null
    postId: string | null
    keyword: string | null
    keywordNormalized: string | null
    replyMessage: string | null
    linkUrl: string | null
    status: $Enums.RuleStatus | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AutomationRuleCountAggregateOutputType = {
    id: number
    instagramAccountId: number
    triggerType: number
    postId: number
    keyword: number
    keywordNormalized: number
    replyMessage: number
    linkUrl: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AutomationRuleMinAggregateInputType = {
    id?: true
    instagramAccountId?: true
    triggerType?: true
    postId?: true
    keyword?: true
    keywordNormalized?: true
    replyMessage?: true
    linkUrl?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AutomationRuleMaxAggregateInputType = {
    id?: true
    instagramAccountId?: true
    triggerType?: true
    postId?: true
    keyword?: true
    keywordNormalized?: true
    replyMessage?: true
    linkUrl?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AutomationRuleCountAggregateInputType = {
    id?: true
    instagramAccountId?: true
    triggerType?: true
    postId?: true
    keyword?: true
    keywordNormalized?: true
    replyMessage?: true
    linkUrl?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AutomationRuleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AutomationRule to aggregate.
     */
    where?: AutomationRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AutomationRules to fetch.
     */
    orderBy?: AutomationRuleOrderByWithRelationInput | AutomationRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AutomationRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AutomationRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AutomationRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AutomationRules
    **/
    _count?: true | AutomationRuleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AutomationRuleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AutomationRuleMaxAggregateInputType
  }

  export type GetAutomationRuleAggregateType<T extends AutomationRuleAggregateArgs> = {
        [P in keyof T & keyof AggregateAutomationRule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAutomationRule[P]>
      : GetScalarType<T[P], AggregateAutomationRule[P]>
  }




  export type AutomationRuleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AutomationRuleWhereInput
    orderBy?: AutomationRuleOrderByWithAggregationInput | AutomationRuleOrderByWithAggregationInput[]
    by: AutomationRuleScalarFieldEnum[] | AutomationRuleScalarFieldEnum
    having?: AutomationRuleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AutomationRuleCountAggregateInputType | true
    _min?: AutomationRuleMinAggregateInputType
    _max?: AutomationRuleMaxAggregateInputType
  }

  export type AutomationRuleGroupByOutputType = {
    id: string
    instagramAccountId: string
    triggerType: $Enums.RuleTriggerType
    postId: string | null
    keyword: string | null
    keywordNormalized: string | null
    replyMessage: string
    linkUrl: string | null
    status: $Enums.RuleStatus
    createdAt: Date
    updatedAt: Date
    _count: AutomationRuleCountAggregateOutputType | null
    _min: AutomationRuleMinAggregateOutputType | null
    _max: AutomationRuleMaxAggregateOutputType | null
  }

  type GetAutomationRuleGroupByPayload<T extends AutomationRuleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AutomationRuleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AutomationRuleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AutomationRuleGroupByOutputType[P]>
            : GetScalarType<T[P], AutomationRuleGroupByOutputType[P]>
        }
      >
    >


  export type AutomationRuleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    triggerType?: boolean
    postId?: boolean
    keyword?: boolean
    keywordNormalized?: boolean
    replyMessage?: boolean
    linkUrl?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    executionLogs?: boolean | AutomationRule$executionLogsArgs<ExtArgs>
    _count?: boolean | AutomationRuleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["automationRule"]>

  export type AutomationRuleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    triggerType?: boolean
    postId?: boolean
    keyword?: boolean
    keywordNormalized?: boolean
    replyMessage?: boolean
    linkUrl?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["automationRule"]>

  export type AutomationRuleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    triggerType?: boolean
    postId?: boolean
    keyword?: boolean
    keywordNormalized?: boolean
    replyMessage?: boolean
    linkUrl?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["automationRule"]>

  export type AutomationRuleSelectScalar = {
    id?: boolean
    instagramAccountId?: boolean
    triggerType?: boolean
    postId?: boolean
    keyword?: boolean
    keywordNormalized?: boolean
    replyMessage?: boolean
    linkUrl?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AutomationRuleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "instagramAccountId" | "triggerType" | "postId" | "keyword" | "keywordNormalized" | "replyMessage" | "linkUrl" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["automationRule"]>
  export type AutomationRuleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    executionLogs?: boolean | AutomationRule$executionLogsArgs<ExtArgs>
    _count?: boolean | AutomationRuleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AutomationRuleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }
  export type AutomationRuleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }

  export type $AutomationRulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AutomationRule"
    objects: {
      instagramAccount: Prisma.$InstagramAccountPayload<ExtArgs>
      executionLogs: Prisma.$ExecutionLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      instagramAccountId: string
      triggerType: $Enums.RuleTriggerType
      postId: string | null
      keyword: string | null
      keywordNormalized: string | null
      replyMessage: string
      linkUrl: string | null
      status: $Enums.RuleStatus
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["automationRule"]>
    composites: {}
  }

  type AutomationRuleGetPayload<S extends boolean | null | undefined | AutomationRuleDefaultArgs> = $Result.GetResult<Prisma.$AutomationRulePayload, S>

  type AutomationRuleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AutomationRuleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AutomationRuleCountAggregateInputType | true
    }

  export interface AutomationRuleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AutomationRule'], meta: { name: 'AutomationRule' } }
    /**
     * Find zero or one AutomationRule that matches the filter.
     * @param {AutomationRuleFindUniqueArgs} args - Arguments to find a AutomationRule
     * @example
     * // Get one AutomationRule
     * const automationRule = await prisma.automationRule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AutomationRuleFindUniqueArgs>(args: SelectSubset<T, AutomationRuleFindUniqueArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AutomationRule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AutomationRuleFindUniqueOrThrowArgs} args - Arguments to find a AutomationRule
     * @example
     * // Get one AutomationRule
     * const automationRule = await prisma.automationRule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AutomationRuleFindUniqueOrThrowArgs>(args: SelectSubset<T, AutomationRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AutomationRule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AutomationRuleFindFirstArgs} args - Arguments to find a AutomationRule
     * @example
     * // Get one AutomationRule
     * const automationRule = await prisma.automationRule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AutomationRuleFindFirstArgs>(args?: SelectSubset<T, AutomationRuleFindFirstArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AutomationRule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AutomationRuleFindFirstOrThrowArgs} args - Arguments to find a AutomationRule
     * @example
     * // Get one AutomationRule
     * const automationRule = await prisma.automationRule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AutomationRuleFindFirstOrThrowArgs>(args?: SelectSubset<T, AutomationRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AutomationRules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AutomationRuleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AutomationRules
     * const automationRules = await prisma.automationRule.findMany()
     * 
     * // Get first 10 AutomationRules
     * const automationRules = await prisma.automationRule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const automationRuleWithIdOnly = await prisma.automationRule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AutomationRuleFindManyArgs>(args?: SelectSubset<T, AutomationRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AutomationRule.
     * @param {AutomationRuleCreateArgs} args - Arguments to create a AutomationRule.
     * @example
     * // Create one AutomationRule
     * const AutomationRule = await prisma.automationRule.create({
     *   data: {
     *     // ... data to create a AutomationRule
     *   }
     * })
     * 
     */
    create<T extends AutomationRuleCreateArgs>(args: SelectSubset<T, AutomationRuleCreateArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AutomationRules.
     * @param {AutomationRuleCreateManyArgs} args - Arguments to create many AutomationRules.
     * @example
     * // Create many AutomationRules
     * const automationRule = await prisma.automationRule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AutomationRuleCreateManyArgs>(args?: SelectSubset<T, AutomationRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AutomationRules and returns the data saved in the database.
     * @param {AutomationRuleCreateManyAndReturnArgs} args - Arguments to create many AutomationRules.
     * @example
     * // Create many AutomationRules
     * const automationRule = await prisma.automationRule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AutomationRules and only return the `id`
     * const automationRuleWithIdOnly = await prisma.automationRule.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AutomationRuleCreateManyAndReturnArgs>(args?: SelectSubset<T, AutomationRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AutomationRule.
     * @param {AutomationRuleDeleteArgs} args - Arguments to delete one AutomationRule.
     * @example
     * // Delete one AutomationRule
     * const AutomationRule = await prisma.automationRule.delete({
     *   where: {
     *     // ... filter to delete one AutomationRule
     *   }
     * })
     * 
     */
    delete<T extends AutomationRuleDeleteArgs>(args: SelectSubset<T, AutomationRuleDeleteArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AutomationRule.
     * @param {AutomationRuleUpdateArgs} args - Arguments to update one AutomationRule.
     * @example
     * // Update one AutomationRule
     * const automationRule = await prisma.automationRule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AutomationRuleUpdateArgs>(args: SelectSubset<T, AutomationRuleUpdateArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AutomationRules.
     * @param {AutomationRuleDeleteManyArgs} args - Arguments to filter AutomationRules to delete.
     * @example
     * // Delete a few AutomationRules
     * const { count } = await prisma.automationRule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AutomationRuleDeleteManyArgs>(args?: SelectSubset<T, AutomationRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AutomationRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AutomationRuleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AutomationRules
     * const automationRule = await prisma.automationRule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AutomationRuleUpdateManyArgs>(args: SelectSubset<T, AutomationRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AutomationRules and returns the data updated in the database.
     * @param {AutomationRuleUpdateManyAndReturnArgs} args - Arguments to update many AutomationRules.
     * @example
     * // Update many AutomationRules
     * const automationRule = await prisma.automationRule.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AutomationRules and only return the `id`
     * const automationRuleWithIdOnly = await prisma.automationRule.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AutomationRuleUpdateManyAndReturnArgs>(args: SelectSubset<T, AutomationRuleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AutomationRule.
     * @param {AutomationRuleUpsertArgs} args - Arguments to update or create a AutomationRule.
     * @example
     * // Update or create a AutomationRule
     * const automationRule = await prisma.automationRule.upsert({
     *   create: {
     *     // ... data to create a AutomationRule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AutomationRule we want to update
     *   }
     * })
     */
    upsert<T extends AutomationRuleUpsertArgs>(args: SelectSubset<T, AutomationRuleUpsertArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AutomationRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AutomationRuleCountArgs} args - Arguments to filter AutomationRules to count.
     * @example
     * // Count the number of AutomationRules
     * const count = await prisma.automationRule.count({
     *   where: {
     *     // ... the filter for the AutomationRules we want to count
     *   }
     * })
    **/
    count<T extends AutomationRuleCountArgs>(
      args?: Subset<T, AutomationRuleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AutomationRuleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AutomationRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AutomationRuleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AutomationRuleAggregateArgs>(args: Subset<T, AutomationRuleAggregateArgs>): Prisma.PrismaPromise<GetAutomationRuleAggregateType<T>>

    /**
     * Group by AutomationRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AutomationRuleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AutomationRuleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AutomationRuleGroupByArgs['orderBy'] }
        : { orderBy?: AutomationRuleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AutomationRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAutomationRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AutomationRule model
   */
  readonly fields: AutomationRuleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AutomationRule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AutomationRuleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    instagramAccount<T extends InstagramAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccountDefaultArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    executionLogs<T extends AutomationRule$executionLogsArgs<ExtArgs> = {}>(args?: Subset<T, AutomationRule$executionLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AutomationRule model
   */
  interface AutomationRuleFieldRefs {
    readonly id: FieldRef<"AutomationRule", 'String'>
    readonly instagramAccountId: FieldRef<"AutomationRule", 'String'>
    readonly triggerType: FieldRef<"AutomationRule", 'RuleTriggerType'>
    readonly postId: FieldRef<"AutomationRule", 'String'>
    readonly keyword: FieldRef<"AutomationRule", 'String'>
    readonly keywordNormalized: FieldRef<"AutomationRule", 'String'>
    readonly replyMessage: FieldRef<"AutomationRule", 'String'>
    readonly linkUrl: FieldRef<"AutomationRule", 'String'>
    readonly status: FieldRef<"AutomationRule", 'RuleStatus'>
    readonly createdAt: FieldRef<"AutomationRule", 'DateTime'>
    readonly updatedAt: FieldRef<"AutomationRule", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AutomationRule findUnique
   */
  export type AutomationRuleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * Filter, which AutomationRule to fetch.
     */
    where: AutomationRuleWhereUniqueInput
  }

  /**
   * AutomationRule findUniqueOrThrow
   */
  export type AutomationRuleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * Filter, which AutomationRule to fetch.
     */
    where: AutomationRuleWhereUniqueInput
  }

  /**
   * AutomationRule findFirst
   */
  export type AutomationRuleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * Filter, which AutomationRule to fetch.
     */
    where?: AutomationRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AutomationRules to fetch.
     */
    orderBy?: AutomationRuleOrderByWithRelationInput | AutomationRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AutomationRules.
     */
    cursor?: AutomationRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AutomationRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AutomationRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AutomationRules.
     */
    distinct?: AutomationRuleScalarFieldEnum | AutomationRuleScalarFieldEnum[]
  }

  /**
   * AutomationRule findFirstOrThrow
   */
  export type AutomationRuleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * Filter, which AutomationRule to fetch.
     */
    where?: AutomationRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AutomationRules to fetch.
     */
    orderBy?: AutomationRuleOrderByWithRelationInput | AutomationRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AutomationRules.
     */
    cursor?: AutomationRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AutomationRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AutomationRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AutomationRules.
     */
    distinct?: AutomationRuleScalarFieldEnum | AutomationRuleScalarFieldEnum[]
  }

  /**
   * AutomationRule findMany
   */
  export type AutomationRuleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * Filter, which AutomationRules to fetch.
     */
    where?: AutomationRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AutomationRules to fetch.
     */
    orderBy?: AutomationRuleOrderByWithRelationInput | AutomationRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AutomationRules.
     */
    cursor?: AutomationRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AutomationRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AutomationRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AutomationRules.
     */
    distinct?: AutomationRuleScalarFieldEnum | AutomationRuleScalarFieldEnum[]
  }

  /**
   * AutomationRule create
   */
  export type AutomationRuleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * The data needed to create a AutomationRule.
     */
    data: XOR<AutomationRuleCreateInput, AutomationRuleUncheckedCreateInput>
  }

  /**
   * AutomationRule createMany
   */
  export type AutomationRuleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AutomationRules.
     */
    data: AutomationRuleCreateManyInput | AutomationRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AutomationRule createManyAndReturn
   */
  export type AutomationRuleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * The data used to create many AutomationRules.
     */
    data: AutomationRuleCreateManyInput | AutomationRuleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AutomationRule update
   */
  export type AutomationRuleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * The data needed to update a AutomationRule.
     */
    data: XOR<AutomationRuleUpdateInput, AutomationRuleUncheckedUpdateInput>
    /**
     * Choose, which AutomationRule to update.
     */
    where: AutomationRuleWhereUniqueInput
  }

  /**
   * AutomationRule updateMany
   */
  export type AutomationRuleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AutomationRules.
     */
    data: XOR<AutomationRuleUpdateManyMutationInput, AutomationRuleUncheckedUpdateManyInput>
    /**
     * Filter which AutomationRules to update
     */
    where?: AutomationRuleWhereInput
    /**
     * Limit how many AutomationRules to update.
     */
    limit?: number
  }

  /**
   * AutomationRule updateManyAndReturn
   */
  export type AutomationRuleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * The data used to update AutomationRules.
     */
    data: XOR<AutomationRuleUpdateManyMutationInput, AutomationRuleUncheckedUpdateManyInput>
    /**
     * Filter which AutomationRules to update
     */
    where?: AutomationRuleWhereInput
    /**
     * Limit how many AutomationRules to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AutomationRule upsert
   */
  export type AutomationRuleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * The filter to search for the AutomationRule to update in case it exists.
     */
    where: AutomationRuleWhereUniqueInput
    /**
     * In case the AutomationRule found by the `where` argument doesn't exist, create a new AutomationRule with this data.
     */
    create: XOR<AutomationRuleCreateInput, AutomationRuleUncheckedCreateInput>
    /**
     * In case the AutomationRule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AutomationRuleUpdateInput, AutomationRuleUncheckedUpdateInput>
  }

  /**
   * AutomationRule delete
   */
  export type AutomationRuleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    /**
     * Filter which AutomationRule to delete.
     */
    where: AutomationRuleWhereUniqueInput
  }

  /**
   * AutomationRule deleteMany
   */
  export type AutomationRuleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AutomationRules to delete
     */
    where?: AutomationRuleWhereInput
    /**
     * Limit how many AutomationRules to delete.
     */
    limit?: number
  }

  /**
   * AutomationRule.executionLogs
   */
  export type AutomationRule$executionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    where?: ExecutionLogWhereInput
    orderBy?: ExecutionLogOrderByWithRelationInput | ExecutionLogOrderByWithRelationInput[]
    cursor?: ExecutionLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExecutionLogScalarFieldEnum | ExecutionLogScalarFieldEnum[]
  }

  /**
   * AutomationRule without action
   */
  export type AutomationRuleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
  }


  /**
   * Model DefaultReplyConfig
   */

  export type AggregateDefaultReplyConfig = {
    _count: DefaultReplyConfigCountAggregateOutputType | null
    _avg: DefaultReplyConfigAvgAggregateOutputType | null
    _sum: DefaultReplyConfigSumAggregateOutputType | null
    _min: DefaultReplyConfigMinAggregateOutputType | null
    _max: DefaultReplyConfigMaxAggregateOutputType | null
  }

  export type DefaultReplyConfigAvgAggregateOutputType = {
    cooldownSeconds: number | null
  }

  export type DefaultReplyConfigSumAggregateOutputType = {
    cooldownSeconds: number | null
  }

  export type DefaultReplyConfigMinAggregateOutputType = {
    id: string | null
    instagramAccountId: string | null
    enabled: boolean | null
    replyMessage: string | null
    linkUrl: string | null
    cooldownSeconds: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DefaultReplyConfigMaxAggregateOutputType = {
    id: string | null
    instagramAccountId: string | null
    enabled: boolean | null
    replyMessage: string | null
    linkUrl: string | null
    cooldownSeconds: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DefaultReplyConfigCountAggregateOutputType = {
    id: number
    instagramAccountId: number
    enabled: number
    replyMessage: number
    linkUrl: number
    cooldownSeconds: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DefaultReplyConfigAvgAggregateInputType = {
    cooldownSeconds?: true
  }

  export type DefaultReplyConfigSumAggregateInputType = {
    cooldownSeconds?: true
  }

  export type DefaultReplyConfigMinAggregateInputType = {
    id?: true
    instagramAccountId?: true
    enabled?: true
    replyMessage?: true
    linkUrl?: true
    cooldownSeconds?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DefaultReplyConfigMaxAggregateInputType = {
    id?: true
    instagramAccountId?: true
    enabled?: true
    replyMessage?: true
    linkUrl?: true
    cooldownSeconds?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DefaultReplyConfigCountAggregateInputType = {
    id?: true
    instagramAccountId?: true
    enabled?: true
    replyMessage?: true
    linkUrl?: true
    cooldownSeconds?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DefaultReplyConfigAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DefaultReplyConfig to aggregate.
     */
    where?: DefaultReplyConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DefaultReplyConfigs to fetch.
     */
    orderBy?: DefaultReplyConfigOrderByWithRelationInput | DefaultReplyConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DefaultReplyConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DefaultReplyConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DefaultReplyConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DefaultReplyConfigs
    **/
    _count?: true | DefaultReplyConfigCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DefaultReplyConfigAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DefaultReplyConfigSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DefaultReplyConfigMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DefaultReplyConfigMaxAggregateInputType
  }

  export type GetDefaultReplyConfigAggregateType<T extends DefaultReplyConfigAggregateArgs> = {
        [P in keyof T & keyof AggregateDefaultReplyConfig]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDefaultReplyConfig[P]>
      : GetScalarType<T[P], AggregateDefaultReplyConfig[P]>
  }




  export type DefaultReplyConfigGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DefaultReplyConfigWhereInput
    orderBy?: DefaultReplyConfigOrderByWithAggregationInput | DefaultReplyConfigOrderByWithAggregationInput[]
    by: DefaultReplyConfigScalarFieldEnum[] | DefaultReplyConfigScalarFieldEnum
    having?: DefaultReplyConfigScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DefaultReplyConfigCountAggregateInputType | true
    _avg?: DefaultReplyConfigAvgAggregateInputType
    _sum?: DefaultReplyConfigSumAggregateInputType
    _min?: DefaultReplyConfigMinAggregateInputType
    _max?: DefaultReplyConfigMaxAggregateInputType
  }

  export type DefaultReplyConfigGroupByOutputType = {
    id: string
    instagramAccountId: string
    enabled: boolean
    replyMessage: string
    linkUrl: string | null
    cooldownSeconds: number
    createdAt: Date
    updatedAt: Date
    _count: DefaultReplyConfigCountAggregateOutputType | null
    _avg: DefaultReplyConfigAvgAggregateOutputType | null
    _sum: DefaultReplyConfigSumAggregateOutputType | null
    _min: DefaultReplyConfigMinAggregateOutputType | null
    _max: DefaultReplyConfigMaxAggregateOutputType | null
  }

  type GetDefaultReplyConfigGroupByPayload<T extends DefaultReplyConfigGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DefaultReplyConfigGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DefaultReplyConfigGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DefaultReplyConfigGroupByOutputType[P]>
            : GetScalarType<T[P], DefaultReplyConfigGroupByOutputType[P]>
        }
      >
    >


  export type DefaultReplyConfigSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    enabled?: boolean
    replyMessage?: boolean
    linkUrl?: boolean
    cooldownSeconds?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    executionLogs?: boolean | DefaultReplyConfig$executionLogsArgs<ExtArgs>
    _count?: boolean | DefaultReplyConfigCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["defaultReplyConfig"]>

  export type DefaultReplyConfigSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    enabled?: boolean
    replyMessage?: boolean
    linkUrl?: boolean
    cooldownSeconds?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["defaultReplyConfig"]>

  export type DefaultReplyConfigSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    enabled?: boolean
    replyMessage?: boolean
    linkUrl?: boolean
    cooldownSeconds?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["defaultReplyConfig"]>

  export type DefaultReplyConfigSelectScalar = {
    id?: boolean
    instagramAccountId?: boolean
    enabled?: boolean
    replyMessage?: boolean
    linkUrl?: boolean
    cooldownSeconds?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DefaultReplyConfigOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "instagramAccountId" | "enabled" | "replyMessage" | "linkUrl" | "cooldownSeconds" | "createdAt" | "updatedAt", ExtArgs["result"]["defaultReplyConfig"]>
  export type DefaultReplyConfigInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    executionLogs?: boolean | DefaultReplyConfig$executionLogsArgs<ExtArgs>
    _count?: boolean | DefaultReplyConfigCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DefaultReplyConfigIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }
  export type DefaultReplyConfigIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }

  export type $DefaultReplyConfigPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DefaultReplyConfig"
    objects: {
      instagramAccount: Prisma.$InstagramAccountPayload<ExtArgs>
      executionLogs: Prisma.$ExecutionLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      instagramAccountId: string
      enabled: boolean
      replyMessage: string
      linkUrl: string | null
      cooldownSeconds: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["defaultReplyConfig"]>
    composites: {}
  }

  type DefaultReplyConfigGetPayload<S extends boolean | null | undefined | DefaultReplyConfigDefaultArgs> = $Result.GetResult<Prisma.$DefaultReplyConfigPayload, S>

  type DefaultReplyConfigCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DefaultReplyConfigFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DefaultReplyConfigCountAggregateInputType | true
    }

  export interface DefaultReplyConfigDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DefaultReplyConfig'], meta: { name: 'DefaultReplyConfig' } }
    /**
     * Find zero or one DefaultReplyConfig that matches the filter.
     * @param {DefaultReplyConfigFindUniqueArgs} args - Arguments to find a DefaultReplyConfig
     * @example
     * // Get one DefaultReplyConfig
     * const defaultReplyConfig = await prisma.defaultReplyConfig.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DefaultReplyConfigFindUniqueArgs>(args: SelectSubset<T, DefaultReplyConfigFindUniqueArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DefaultReplyConfig that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DefaultReplyConfigFindUniqueOrThrowArgs} args - Arguments to find a DefaultReplyConfig
     * @example
     * // Get one DefaultReplyConfig
     * const defaultReplyConfig = await prisma.defaultReplyConfig.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DefaultReplyConfigFindUniqueOrThrowArgs>(args: SelectSubset<T, DefaultReplyConfigFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DefaultReplyConfig that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyConfigFindFirstArgs} args - Arguments to find a DefaultReplyConfig
     * @example
     * // Get one DefaultReplyConfig
     * const defaultReplyConfig = await prisma.defaultReplyConfig.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DefaultReplyConfigFindFirstArgs>(args?: SelectSubset<T, DefaultReplyConfigFindFirstArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DefaultReplyConfig that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyConfigFindFirstOrThrowArgs} args - Arguments to find a DefaultReplyConfig
     * @example
     * // Get one DefaultReplyConfig
     * const defaultReplyConfig = await prisma.defaultReplyConfig.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DefaultReplyConfigFindFirstOrThrowArgs>(args?: SelectSubset<T, DefaultReplyConfigFindFirstOrThrowArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DefaultReplyConfigs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyConfigFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DefaultReplyConfigs
     * const defaultReplyConfigs = await prisma.defaultReplyConfig.findMany()
     * 
     * // Get first 10 DefaultReplyConfigs
     * const defaultReplyConfigs = await prisma.defaultReplyConfig.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const defaultReplyConfigWithIdOnly = await prisma.defaultReplyConfig.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DefaultReplyConfigFindManyArgs>(args?: SelectSubset<T, DefaultReplyConfigFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DefaultReplyConfig.
     * @param {DefaultReplyConfigCreateArgs} args - Arguments to create a DefaultReplyConfig.
     * @example
     * // Create one DefaultReplyConfig
     * const DefaultReplyConfig = await prisma.defaultReplyConfig.create({
     *   data: {
     *     // ... data to create a DefaultReplyConfig
     *   }
     * })
     * 
     */
    create<T extends DefaultReplyConfigCreateArgs>(args: SelectSubset<T, DefaultReplyConfigCreateArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DefaultReplyConfigs.
     * @param {DefaultReplyConfigCreateManyArgs} args - Arguments to create many DefaultReplyConfigs.
     * @example
     * // Create many DefaultReplyConfigs
     * const defaultReplyConfig = await prisma.defaultReplyConfig.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DefaultReplyConfigCreateManyArgs>(args?: SelectSubset<T, DefaultReplyConfigCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DefaultReplyConfigs and returns the data saved in the database.
     * @param {DefaultReplyConfigCreateManyAndReturnArgs} args - Arguments to create many DefaultReplyConfigs.
     * @example
     * // Create many DefaultReplyConfigs
     * const defaultReplyConfig = await prisma.defaultReplyConfig.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DefaultReplyConfigs and only return the `id`
     * const defaultReplyConfigWithIdOnly = await prisma.defaultReplyConfig.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DefaultReplyConfigCreateManyAndReturnArgs>(args?: SelectSubset<T, DefaultReplyConfigCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DefaultReplyConfig.
     * @param {DefaultReplyConfigDeleteArgs} args - Arguments to delete one DefaultReplyConfig.
     * @example
     * // Delete one DefaultReplyConfig
     * const DefaultReplyConfig = await prisma.defaultReplyConfig.delete({
     *   where: {
     *     // ... filter to delete one DefaultReplyConfig
     *   }
     * })
     * 
     */
    delete<T extends DefaultReplyConfigDeleteArgs>(args: SelectSubset<T, DefaultReplyConfigDeleteArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DefaultReplyConfig.
     * @param {DefaultReplyConfigUpdateArgs} args - Arguments to update one DefaultReplyConfig.
     * @example
     * // Update one DefaultReplyConfig
     * const defaultReplyConfig = await prisma.defaultReplyConfig.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DefaultReplyConfigUpdateArgs>(args: SelectSubset<T, DefaultReplyConfigUpdateArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DefaultReplyConfigs.
     * @param {DefaultReplyConfigDeleteManyArgs} args - Arguments to filter DefaultReplyConfigs to delete.
     * @example
     * // Delete a few DefaultReplyConfigs
     * const { count } = await prisma.defaultReplyConfig.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DefaultReplyConfigDeleteManyArgs>(args?: SelectSubset<T, DefaultReplyConfigDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DefaultReplyConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyConfigUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DefaultReplyConfigs
     * const defaultReplyConfig = await prisma.defaultReplyConfig.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DefaultReplyConfigUpdateManyArgs>(args: SelectSubset<T, DefaultReplyConfigUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DefaultReplyConfigs and returns the data updated in the database.
     * @param {DefaultReplyConfigUpdateManyAndReturnArgs} args - Arguments to update many DefaultReplyConfigs.
     * @example
     * // Update many DefaultReplyConfigs
     * const defaultReplyConfig = await prisma.defaultReplyConfig.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DefaultReplyConfigs and only return the `id`
     * const defaultReplyConfigWithIdOnly = await prisma.defaultReplyConfig.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DefaultReplyConfigUpdateManyAndReturnArgs>(args: SelectSubset<T, DefaultReplyConfigUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DefaultReplyConfig.
     * @param {DefaultReplyConfigUpsertArgs} args - Arguments to update or create a DefaultReplyConfig.
     * @example
     * // Update or create a DefaultReplyConfig
     * const defaultReplyConfig = await prisma.defaultReplyConfig.upsert({
     *   create: {
     *     // ... data to create a DefaultReplyConfig
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DefaultReplyConfig we want to update
     *   }
     * })
     */
    upsert<T extends DefaultReplyConfigUpsertArgs>(args: SelectSubset<T, DefaultReplyConfigUpsertArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DefaultReplyConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyConfigCountArgs} args - Arguments to filter DefaultReplyConfigs to count.
     * @example
     * // Count the number of DefaultReplyConfigs
     * const count = await prisma.defaultReplyConfig.count({
     *   where: {
     *     // ... the filter for the DefaultReplyConfigs we want to count
     *   }
     * })
    **/
    count<T extends DefaultReplyConfigCountArgs>(
      args?: Subset<T, DefaultReplyConfigCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DefaultReplyConfigCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DefaultReplyConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyConfigAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DefaultReplyConfigAggregateArgs>(args: Subset<T, DefaultReplyConfigAggregateArgs>): Prisma.PrismaPromise<GetDefaultReplyConfigAggregateType<T>>

    /**
     * Group by DefaultReplyConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyConfigGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DefaultReplyConfigGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DefaultReplyConfigGroupByArgs['orderBy'] }
        : { orderBy?: DefaultReplyConfigGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DefaultReplyConfigGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDefaultReplyConfigGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DefaultReplyConfig model
   */
  readonly fields: DefaultReplyConfigFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DefaultReplyConfig.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DefaultReplyConfigClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    instagramAccount<T extends InstagramAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccountDefaultArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    executionLogs<T extends DefaultReplyConfig$executionLogsArgs<ExtArgs> = {}>(args?: Subset<T, DefaultReplyConfig$executionLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DefaultReplyConfig model
   */
  interface DefaultReplyConfigFieldRefs {
    readonly id: FieldRef<"DefaultReplyConfig", 'String'>
    readonly instagramAccountId: FieldRef<"DefaultReplyConfig", 'String'>
    readonly enabled: FieldRef<"DefaultReplyConfig", 'Boolean'>
    readonly replyMessage: FieldRef<"DefaultReplyConfig", 'String'>
    readonly linkUrl: FieldRef<"DefaultReplyConfig", 'String'>
    readonly cooldownSeconds: FieldRef<"DefaultReplyConfig", 'Int'>
    readonly createdAt: FieldRef<"DefaultReplyConfig", 'DateTime'>
    readonly updatedAt: FieldRef<"DefaultReplyConfig", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DefaultReplyConfig findUnique
   */
  export type DefaultReplyConfigFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyConfig to fetch.
     */
    where: DefaultReplyConfigWhereUniqueInput
  }

  /**
   * DefaultReplyConfig findUniqueOrThrow
   */
  export type DefaultReplyConfigFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyConfig to fetch.
     */
    where: DefaultReplyConfigWhereUniqueInput
  }

  /**
   * DefaultReplyConfig findFirst
   */
  export type DefaultReplyConfigFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyConfig to fetch.
     */
    where?: DefaultReplyConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DefaultReplyConfigs to fetch.
     */
    orderBy?: DefaultReplyConfigOrderByWithRelationInput | DefaultReplyConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DefaultReplyConfigs.
     */
    cursor?: DefaultReplyConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DefaultReplyConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DefaultReplyConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DefaultReplyConfigs.
     */
    distinct?: DefaultReplyConfigScalarFieldEnum | DefaultReplyConfigScalarFieldEnum[]
  }

  /**
   * DefaultReplyConfig findFirstOrThrow
   */
  export type DefaultReplyConfigFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyConfig to fetch.
     */
    where?: DefaultReplyConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DefaultReplyConfigs to fetch.
     */
    orderBy?: DefaultReplyConfigOrderByWithRelationInput | DefaultReplyConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DefaultReplyConfigs.
     */
    cursor?: DefaultReplyConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DefaultReplyConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DefaultReplyConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DefaultReplyConfigs.
     */
    distinct?: DefaultReplyConfigScalarFieldEnum | DefaultReplyConfigScalarFieldEnum[]
  }

  /**
   * DefaultReplyConfig findMany
   */
  export type DefaultReplyConfigFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyConfigs to fetch.
     */
    where?: DefaultReplyConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DefaultReplyConfigs to fetch.
     */
    orderBy?: DefaultReplyConfigOrderByWithRelationInput | DefaultReplyConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DefaultReplyConfigs.
     */
    cursor?: DefaultReplyConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DefaultReplyConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DefaultReplyConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DefaultReplyConfigs.
     */
    distinct?: DefaultReplyConfigScalarFieldEnum | DefaultReplyConfigScalarFieldEnum[]
  }

  /**
   * DefaultReplyConfig create
   */
  export type DefaultReplyConfigCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * The data needed to create a DefaultReplyConfig.
     */
    data: XOR<DefaultReplyConfigCreateInput, DefaultReplyConfigUncheckedCreateInput>
  }

  /**
   * DefaultReplyConfig createMany
   */
  export type DefaultReplyConfigCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DefaultReplyConfigs.
     */
    data: DefaultReplyConfigCreateManyInput | DefaultReplyConfigCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DefaultReplyConfig createManyAndReturn
   */
  export type DefaultReplyConfigCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * The data used to create many DefaultReplyConfigs.
     */
    data: DefaultReplyConfigCreateManyInput | DefaultReplyConfigCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DefaultReplyConfig update
   */
  export type DefaultReplyConfigUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * The data needed to update a DefaultReplyConfig.
     */
    data: XOR<DefaultReplyConfigUpdateInput, DefaultReplyConfigUncheckedUpdateInput>
    /**
     * Choose, which DefaultReplyConfig to update.
     */
    where: DefaultReplyConfigWhereUniqueInput
  }

  /**
   * DefaultReplyConfig updateMany
   */
  export type DefaultReplyConfigUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DefaultReplyConfigs.
     */
    data: XOR<DefaultReplyConfigUpdateManyMutationInput, DefaultReplyConfigUncheckedUpdateManyInput>
    /**
     * Filter which DefaultReplyConfigs to update
     */
    where?: DefaultReplyConfigWhereInput
    /**
     * Limit how many DefaultReplyConfigs to update.
     */
    limit?: number
  }

  /**
   * DefaultReplyConfig updateManyAndReturn
   */
  export type DefaultReplyConfigUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * The data used to update DefaultReplyConfigs.
     */
    data: XOR<DefaultReplyConfigUpdateManyMutationInput, DefaultReplyConfigUncheckedUpdateManyInput>
    /**
     * Filter which DefaultReplyConfigs to update
     */
    where?: DefaultReplyConfigWhereInput
    /**
     * Limit how many DefaultReplyConfigs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DefaultReplyConfig upsert
   */
  export type DefaultReplyConfigUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * The filter to search for the DefaultReplyConfig to update in case it exists.
     */
    where: DefaultReplyConfigWhereUniqueInput
    /**
     * In case the DefaultReplyConfig found by the `where` argument doesn't exist, create a new DefaultReplyConfig with this data.
     */
    create: XOR<DefaultReplyConfigCreateInput, DefaultReplyConfigUncheckedCreateInput>
    /**
     * In case the DefaultReplyConfig was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DefaultReplyConfigUpdateInput, DefaultReplyConfigUncheckedUpdateInput>
  }

  /**
   * DefaultReplyConfig delete
   */
  export type DefaultReplyConfigDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    /**
     * Filter which DefaultReplyConfig to delete.
     */
    where: DefaultReplyConfigWhereUniqueInput
  }

  /**
   * DefaultReplyConfig deleteMany
   */
  export type DefaultReplyConfigDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DefaultReplyConfigs to delete
     */
    where?: DefaultReplyConfigWhereInput
    /**
     * Limit how many DefaultReplyConfigs to delete.
     */
    limit?: number
  }

  /**
   * DefaultReplyConfig.executionLogs
   */
  export type DefaultReplyConfig$executionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    where?: ExecutionLogWhereInput
    orderBy?: ExecutionLogOrderByWithRelationInput | ExecutionLogOrderByWithRelationInput[]
    cursor?: ExecutionLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExecutionLogScalarFieldEnum | ExecutionLogScalarFieldEnum[]
  }

  /**
   * DefaultReplyConfig without action
   */
  export type DefaultReplyConfigDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
  }


  /**
   * Model DefaultReplyRecipientState
   */

  export type AggregateDefaultReplyRecipientState = {
    _count: DefaultReplyRecipientStateCountAggregateOutputType | null
    _min: DefaultReplyRecipientStateMinAggregateOutputType | null
    _max: DefaultReplyRecipientStateMaxAggregateOutputType | null
  }

  export type DefaultReplyRecipientStateMinAggregateOutputType = {
    id: string | null
    instagramAccountId: string | null
    externalRecipientId: string | null
    blockedUntil: Date | null
    lastAttemptAt: Date | null
    lastSentAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DefaultReplyRecipientStateMaxAggregateOutputType = {
    id: string | null
    instagramAccountId: string | null
    externalRecipientId: string | null
    blockedUntil: Date | null
    lastAttemptAt: Date | null
    lastSentAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DefaultReplyRecipientStateCountAggregateOutputType = {
    id: number
    instagramAccountId: number
    externalRecipientId: number
    blockedUntil: number
    lastAttemptAt: number
    lastSentAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DefaultReplyRecipientStateMinAggregateInputType = {
    id?: true
    instagramAccountId?: true
    externalRecipientId?: true
    blockedUntil?: true
    lastAttemptAt?: true
    lastSentAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DefaultReplyRecipientStateMaxAggregateInputType = {
    id?: true
    instagramAccountId?: true
    externalRecipientId?: true
    blockedUntil?: true
    lastAttemptAt?: true
    lastSentAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DefaultReplyRecipientStateCountAggregateInputType = {
    id?: true
    instagramAccountId?: true
    externalRecipientId?: true
    blockedUntil?: true
    lastAttemptAt?: true
    lastSentAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DefaultReplyRecipientStateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DefaultReplyRecipientState to aggregate.
     */
    where?: DefaultReplyRecipientStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DefaultReplyRecipientStates to fetch.
     */
    orderBy?: DefaultReplyRecipientStateOrderByWithRelationInput | DefaultReplyRecipientStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DefaultReplyRecipientStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DefaultReplyRecipientStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DefaultReplyRecipientStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DefaultReplyRecipientStates
    **/
    _count?: true | DefaultReplyRecipientStateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DefaultReplyRecipientStateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DefaultReplyRecipientStateMaxAggregateInputType
  }

  export type GetDefaultReplyRecipientStateAggregateType<T extends DefaultReplyRecipientStateAggregateArgs> = {
        [P in keyof T & keyof AggregateDefaultReplyRecipientState]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDefaultReplyRecipientState[P]>
      : GetScalarType<T[P], AggregateDefaultReplyRecipientState[P]>
  }




  export type DefaultReplyRecipientStateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DefaultReplyRecipientStateWhereInput
    orderBy?: DefaultReplyRecipientStateOrderByWithAggregationInput | DefaultReplyRecipientStateOrderByWithAggregationInput[]
    by: DefaultReplyRecipientStateScalarFieldEnum[] | DefaultReplyRecipientStateScalarFieldEnum
    having?: DefaultReplyRecipientStateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DefaultReplyRecipientStateCountAggregateInputType | true
    _min?: DefaultReplyRecipientStateMinAggregateInputType
    _max?: DefaultReplyRecipientStateMaxAggregateInputType
  }

  export type DefaultReplyRecipientStateGroupByOutputType = {
    id: string
    instagramAccountId: string
    externalRecipientId: string
    blockedUntil: Date | null
    lastAttemptAt: Date | null
    lastSentAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: DefaultReplyRecipientStateCountAggregateOutputType | null
    _min: DefaultReplyRecipientStateMinAggregateOutputType | null
    _max: DefaultReplyRecipientStateMaxAggregateOutputType | null
  }

  type GetDefaultReplyRecipientStateGroupByPayload<T extends DefaultReplyRecipientStateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DefaultReplyRecipientStateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DefaultReplyRecipientStateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DefaultReplyRecipientStateGroupByOutputType[P]>
            : GetScalarType<T[P], DefaultReplyRecipientStateGroupByOutputType[P]>
        }
      >
    >


  export type DefaultReplyRecipientStateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    externalRecipientId?: boolean
    blockedUntil?: boolean
    lastAttemptAt?: boolean
    lastSentAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["defaultReplyRecipientState"]>

  export type DefaultReplyRecipientStateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    externalRecipientId?: boolean
    blockedUntil?: boolean
    lastAttemptAt?: boolean
    lastSentAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["defaultReplyRecipientState"]>

  export type DefaultReplyRecipientStateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    externalRecipientId?: boolean
    blockedUntil?: boolean
    lastAttemptAt?: boolean
    lastSentAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["defaultReplyRecipientState"]>

  export type DefaultReplyRecipientStateSelectScalar = {
    id?: boolean
    instagramAccountId?: boolean
    externalRecipientId?: boolean
    blockedUntil?: boolean
    lastAttemptAt?: boolean
    lastSentAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DefaultReplyRecipientStateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "instagramAccountId" | "externalRecipientId" | "blockedUntil" | "lastAttemptAt" | "lastSentAt" | "createdAt" | "updatedAt", ExtArgs["result"]["defaultReplyRecipientState"]>
  export type DefaultReplyRecipientStateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }
  export type DefaultReplyRecipientStateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }
  export type DefaultReplyRecipientStateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
  }

  export type $DefaultReplyRecipientStatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DefaultReplyRecipientState"
    objects: {
      instagramAccount: Prisma.$InstagramAccountPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      instagramAccountId: string
      externalRecipientId: string
      blockedUntil: Date | null
      lastAttemptAt: Date | null
      lastSentAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["defaultReplyRecipientState"]>
    composites: {}
  }

  type DefaultReplyRecipientStateGetPayload<S extends boolean | null | undefined | DefaultReplyRecipientStateDefaultArgs> = $Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload, S>

  type DefaultReplyRecipientStateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DefaultReplyRecipientStateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DefaultReplyRecipientStateCountAggregateInputType | true
    }

  export interface DefaultReplyRecipientStateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DefaultReplyRecipientState'], meta: { name: 'DefaultReplyRecipientState' } }
    /**
     * Find zero or one DefaultReplyRecipientState that matches the filter.
     * @param {DefaultReplyRecipientStateFindUniqueArgs} args - Arguments to find a DefaultReplyRecipientState
     * @example
     * // Get one DefaultReplyRecipientState
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DefaultReplyRecipientStateFindUniqueArgs>(args: SelectSubset<T, DefaultReplyRecipientStateFindUniqueArgs<ExtArgs>>): Prisma__DefaultReplyRecipientStateClient<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DefaultReplyRecipientState that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DefaultReplyRecipientStateFindUniqueOrThrowArgs} args - Arguments to find a DefaultReplyRecipientState
     * @example
     * // Get one DefaultReplyRecipientState
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DefaultReplyRecipientStateFindUniqueOrThrowArgs>(args: SelectSubset<T, DefaultReplyRecipientStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DefaultReplyRecipientStateClient<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DefaultReplyRecipientState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyRecipientStateFindFirstArgs} args - Arguments to find a DefaultReplyRecipientState
     * @example
     * // Get one DefaultReplyRecipientState
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DefaultReplyRecipientStateFindFirstArgs>(args?: SelectSubset<T, DefaultReplyRecipientStateFindFirstArgs<ExtArgs>>): Prisma__DefaultReplyRecipientStateClient<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DefaultReplyRecipientState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyRecipientStateFindFirstOrThrowArgs} args - Arguments to find a DefaultReplyRecipientState
     * @example
     * // Get one DefaultReplyRecipientState
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DefaultReplyRecipientStateFindFirstOrThrowArgs>(args?: SelectSubset<T, DefaultReplyRecipientStateFindFirstOrThrowArgs<ExtArgs>>): Prisma__DefaultReplyRecipientStateClient<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DefaultReplyRecipientStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyRecipientStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DefaultReplyRecipientStates
     * const defaultReplyRecipientStates = await prisma.defaultReplyRecipientState.findMany()
     * 
     * // Get first 10 DefaultReplyRecipientStates
     * const defaultReplyRecipientStates = await prisma.defaultReplyRecipientState.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const defaultReplyRecipientStateWithIdOnly = await prisma.defaultReplyRecipientState.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DefaultReplyRecipientStateFindManyArgs>(args?: SelectSubset<T, DefaultReplyRecipientStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DefaultReplyRecipientState.
     * @param {DefaultReplyRecipientStateCreateArgs} args - Arguments to create a DefaultReplyRecipientState.
     * @example
     * // Create one DefaultReplyRecipientState
     * const DefaultReplyRecipientState = await prisma.defaultReplyRecipientState.create({
     *   data: {
     *     // ... data to create a DefaultReplyRecipientState
     *   }
     * })
     * 
     */
    create<T extends DefaultReplyRecipientStateCreateArgs>(args: SelectSubset<T, DefaultReplyRecipientStateCreateArgs<ExtArgs>>): Prisma__DefaultReplyRecipientStateClient<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DefaultReplyRecipientStates.
     * @param {DefaultReplyRecipientStateCreateManyArgs} args - Arguments to create many DefaultReplyRecipientStates.
     * @example
     * // Create many DefaultReplyRecipientStates
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DefaultReplyRecipientStateCreateManyArgs>(args?: SelectSubset<T, DefaultReplyRecipientStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DefaultReplyRecipientStates and returns the data saved in the database.
     * @param {DefaultReplyRecipientStateCreateManyAndReturnArgs} args - Arguments to create many DefaultReplyRecipientStates.
     * @example
     * // Create many DefaultReplyRecipientStates
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DefaultReplyRecipientStates and only return the `id`
     * const defaultReplyRecipientStateWithIdOnly = await prisma.defaultReplyRecipientState.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DefaultReplyRecipientStateCreateManyAndReturnArgs>(args?: SelectSubset<T, DefaultReplyRecipientStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DefaultReplyRecipientState.
     * @param {DefaultReplyRecipientStateDeleteArgs} args - Arguments to delete one DefaultReplyRecipientState.
     * @example
     * // Delete one DefaultReplyRecipientState
     * const DefaultReplyRecipientState = await prisma.defaultReplyRecipientState.delete({
     *   where: {
     *     // ... filter to delete one DefaultReplyRecipientState
     *   }
     * })
     * 
     */
    delete<T extends DefaultReplyRecipientStateDeleteArgs>(args: SelectSubset<T, DefaultReplyRecipientStateDeleteArgs<ExtArgs>>): Prisma__DefaultReplyRecipientStateClient<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DefaultReplyRecipientState.
     * @param {DefaultReplyRecipientStateUpdateArgs} args - Arguments to update one DefaultReplyRecipientState.
     * @example
     * // Update one DefaultReplyRecipientState
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DefaultReplyRecipientStateUpdateArgs>(args: SelectSubset<T, DefaultReplyRecipientStateUpdateArgs<ExtArgs>>): Prisma__DefaultReplyRecipientStateClient<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DefaultReplyRecipientStates.
     * @param {DefaultReplyRecipientStateDeleteManyArgs} args - Arguments to filter DefaultReplyRecipientStates to delete.
     * @example
     * // Delete a few DefaultReplyRecipientStates
     * const { count } = await prisma.defaultReplyRecipientState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DefaultReplyRecipientStateDeleteManyArgs>(args?: SelectSubset<T, DefaultReplyRecipientStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DefaultReplyRecipientStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyRecipientStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DefaultReplyRecipientStates
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DefaultReplyRecipientStateUpdateManyArgs>(args: SelectSubset<T, DefaultReplyRecipientStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DefaultReplyRecipientStates and returns the data updated in the database.
     * @param {DefaultReplyRecipientStateUpdateManyAndReturnArgs} args - Arguments to update many DefaultReplyRecipientStates.
     * @example
     * // Update many DefaultReplyRecipientStates
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DefaultReplyRecipientStates and only return the `id`
     * const defaultReplyRecipientStateWithIdOnly = await prisma.defaultReplyRecipientState.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DefaultReplyRecipientStateUpdateManyAndReturnArgs>(args: SelectSubset<T, DefaultReplyRecipientStateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DefaultReplyRecipientState.
     * @param {DefaultReplyRecipientStateUpsertArgs} args - Arguments to update or create a DefaultReplyRecipientState.
     * @example
     * // Update or create a DefaultReplyRecipientState
     * const defaultReplyRecipientState = await prisma.defaultReplyRecipientState.upsert({
     *   create: {
     *     // ... data to create a DefaultReplyRecipientState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DefaultReplyRecipientState we want to update
     *   }
     * })
     */
    upsert<T extends DefaultReplyRecipientStateUpsertArgs>(args: SelectSubset<T, DefaultReplyRecipientStateUpsertArgs<ExtArgs>>): Prisma__DefaultReplyRecipientStateClient<$Result.GetResult<Prisma.$DefaultReplyRecipientStatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DefaultReplyRecipientStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyRecipientStateCountArgs} args - Arguments to filter DefaultReplyRecipientStates to count.
     * @example
     * // Count the number of DefaultReplyRecipientStates
     * const count = await prisma.defaultReplyRecipientState.count({
     *   where: {
     *     // ... the filter for the DefaultReplyRecipientStates we want to count
     *   }
     * })
    **/
    count<T extends DefaultReplyRecipientStateCountArgs>(
      args?: Subset<T, DefaultReplyRecipientStateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DefaultReplyRecipientStateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DefaultReplyRecipientState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyRecipientStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DefaultReplyRecipientStateAggregateArgs>(args: Subset<T, DefaultReplyRecipientStateAggregateArgs>): Prisma.PrismaPromise<GetDefaultReplyRecipientStateAggregateType<T>>

    /**
     * Group by DefaultReplyRecipientState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DefaultReplyRecipientStateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DefaultReplyRecipientStateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DefaultReplyRecipientStateGroupByArgs['orderBy'] }
        : { orderBy?: DefaultReplyRecipientStateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DefaultReplyRecipientStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDefaultReplyRecipientStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DefaultReplyRecipientState model
   */
  readonly fields: DefaultReplyRecipientStateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DefaultReplyRecipientState.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DefaultReplyRecipientStateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    instagramAccount<T extends InstagramAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccountDefaultArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DefaultReplyRecipientState model
   */
  interface DefaultReplyRecipientStateFieldRefs {
    readonly id: FieldRef<"DefaultReplyRecipientState", 'String'>
    readonly instagramAccountId: FieldRef<"DefaultReplyRecipientState", 'String'>
    readonly externalRecipientId: FieldRef<"DefaultReplyRecipientState", 'String'>
    readonly blockedUntil: FieldRef<"DefaultReplyRecipientState", 'DateTime'>
    readonly lastAttemptAt: FieldRef<"DefaultReplyRecipientState", 'DateTime'>
    readonly lastSentAt: FieldRef<"DefaultReplyRecipientState", 'DateTime'>
    readonly createdAt: FieldRef<"DefaultReplyRecipientState", 'DateTime'>
    readonly updatedAt: FieldRef<"DefaultReplyRecipientState", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DefaultReplyRecipientState findUnique
   */
  export type DefaultReplyRecipientStateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyRecipientState to fetch.
     */
    where: DefaultReplyRecipientStateWhereUniqueInput
  }

  /**
   * DefaultReplyRecipientState findUniqueOrThrow
   */
  export type DefaultReplyRecipientStateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyRecipientState to fetch.
     */
    where: DefaultReplyRecipientStateWhereUniqueInput
  }

  /**
   * DefaultReplyRecipientState findFirst
   */
  export type DefaultReplyRecipientStateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyRecipientState to fetch.
     */
    where?: DefaultReplyRecipientStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DefaultReplyRecipientStates to fetch.
     */
    orderBy?: DefaultReplyRecipientStateOrderByWithRelationInput | DefaultReplyRecipientStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DefaultReplyRecipientStates.
     */
    cursor?: DefaultReplyRecipientStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DefaultReplyRecipientStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DefaultReplyRecipientStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DefaultReplyRecipientStates.
     */
    distinct?: DefaultReplyRecipientStateScalarFieldEnum | DefaultReplyRecipientStateScalarFieldEnum[]
  }

  /**
   * DefaultReplyRecipientState findFirstOrThrow
   */
  export type DefaultReplyRecipientStateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyRecipientState to fetch.
     */
    where?: DefaultReplyRecipientStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DefaultReplyRecipientStates to fetch.
     */
    orderBy?: DefaultReplyRecipientStateOrderByWithRelationInput | DefaultReplyRecipientStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DefaultReplyRecipientStates.
     */
    cursor?: DefaultReplyRecipientStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DefaultReplyRecipientStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DefaultReplyRecipientStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DefaultReplyRecipientStates.
     */
    distinct?: DefaultReplyRecipientStateScalarFieldEnum | DefaultReplyRecipientStateScalarFieldEnum[]
  }

  /**
   * DefaultReplyRecipientState findMany
   */
  export type DefaultReplyRecipientStateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * Filter, which DefaultReplyRecipientStates to fetch.
     */
    where?: DefaultReplyRecipientStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DefaultReplyRecipientStates to fetch.
     */
    orderBy?: DefaultReplyRecipientStateOrderByWithRelationInput | DefaultReplyRecipientStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DefaultReplyRecipientStates.
     */
    cursor?: DefaultReplyRecipientStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DefaultReplyRecipientStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DefaultReplyRecipientStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DefaultReplyRecipientStates.
     */
    distinct?: DefaultReplyRecipientStateScalarFieldEnum | DefaultReplyRecipientStateScalarFieldEnum[]
  }

  /**
   * DefaultReplyRecipientState create
   */
  export type DefaultReplyRecipientStateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * The data needed to create a DefaultReplyRecipientState.
     */
    data: XOR<DefaultReplyRecipientStateCreateInput, DefaultReplyRecipientStateUncheckedCreateInput>
  }

  /**
   * DefaultReplyRecipientState createMany
   */
  export type DefaultReplyRecipientStateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DefaultReplyRecipientStates.
     */
    data: DefaultReplyRecipientStateCreateManyInput | DefaultReplyRecipientStateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DefaultReplyRecipientState createManyAndReturn
   */
  export type DefaultReplyRecipientStateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * The data used to create many DefaultReplyRecipientStates.
     */
    data: DefaultReplyRecipientStateCreateManyInput | DefaultReplyRecipientStateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DefaultReplyRecipientState update
   */
  export type DefaultReplyRecipientStateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * The data needed to update a DefaultReplyRecipientState.
     */
    data: XOR<DefaultReplyRecipientStateUpdateInput, DefaultReplyRecipientStateUncheckedUpdateInput>
    /**
     * Choose, which DefaultReplyRecipientState to update.
     */
    where: DefaultReplyRecipientStateWhereUniqueInput
  }

  /**
   * DefaultReplyRecipientState updateMany
   */
  export type DefaultReplyRecipientStateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DefaultReplyRecipientStates.
     */
    data: XOR<DefaultReplyRecipientStateUpdateManyMutationInput, DefaultReplyRecipientStateUncheckedUpdateManyInput>
    /**
     * Filter which DefaultReplyRecipientStates to update
     */
    where?: DefaultReplyRecipientStateWhereInput
    /**
     * Limit how many DefaultReplyRecipientStates to update.
     */
    limit?: number
  }

  /**
   * DefaultReplyRecipientState updateManyAndReturn
   */
  export type DefaultReplyRecipientStateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * The data used to update DefaultReplyRecipientStates.
     */
    data: XOR<DefaultReplyRecipientStateUpdateManyMutationInput, DefaultReplyRecipientStateUncheckedUpdateManyInput>
    /**
     * Filter which DefaultReplyRecipientStates to update
     */
    where?: DefaultReplyRecipientStateWhereInput
    /**
     * Limit how many DefaultReplyRecipientStates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DefaultReplyRecipientState upsert
   */
  export type DefaultReplyRecipientStateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * The filter to search for the DefaultReplyRecipientState to update in case it exists.
     */
    where: DefaultReplyRecipientStateWhereUniqueInput
    /**
     * In case the DefaultReplyRecipientState found by the `where` argument doesn't exist, create a new DefaultReplyRecipientState with this data.
     */
    create: XOR<DefaultReplyRecipientStateCreateInput, DefaultReplyRecipientStateUncheckedCreateInput>
    /**
     * In case the DefaultReplyRecipientState was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DefaultReplyRecipientStateUpdateInput, DefaultReplyRecipientStateUncheckedUpdateInput>
  }

  /**
   * DefaultReplyRecipientState delete
   */
  export type DefaultReplyRecipientStateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
    /**
     * Filter which DefaultReplyRecipientState to delete.
     */
    where: DefaultReplyRecipientStateWhereUniqueInput
  }

  /**
   * DefaultReplyRecipientState deleteMany
   */
  export type DefaultReplyRecipientStateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DefaultReplyRecipientStates to delete
     */
    where?: DefaultReplyRecipientStateWhereInput
    /**
     * Limit how many DefaultReplyRecipientStates to delete.
     */
    limit?: number
  }

  /**
   * DefaultReplyRecipientState without action
   */
  export type DefaultReplyRecipientStateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyRecipientState
     */
    select?: DefaultReplyRecipientStateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyRecipientState
     */
    omit?: DefaultReplyRecipientStateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyRecipientStateInclude<ExtArgs> | null
  }


  /**
   * Model WebhookEvent
   */

  export type AggregateWebhookEvent = {
    _count: WebhookEventCountAggregateOutputType | null
    _avg: WebhookEventAvgAggregateOutputType | null
    _sum: WebhookEventSumAggregateOutputType | null
    _min: WebhookEventMinAggregateOutputType | null
    _max: WebhookEventMaxAggregateOutputType | null
  }

  export type WebhookEventAvgAggregateOutputType = {
    payloadVersion: number | null
    deliveryCount: number | null
    attemptCount: number | null
  }

  export type WebhookEventSumAggregateOutputType = {
    payloadVersion: number | null
    deliveryCount: number | null
    attemptCount: number | null
  }

  export type WebhookEventMinAggregateOutputType = {
    id: string | null
    instagramAccountId: string | null
    eventType: $Enums.WebhookEventType | null
    externalAccountId: string | null
    externalEventId: string | null
    payloadVersion: number | null
    status: $Enums.WebhookEventStatus | null
    deliveryCount: number | null
    attemptCount: number | null
    receivedAt: Date | null
    lastReceivedAt: Date | null
    processingStartedAt: Date | null
    processedAt: Date | null
    lastErrorCode: string | null
    lastErrorMessage: string | null
  }

  export type WebhookEventMaxAggregateOutputType = {
    id: string | null
    instagramAccountId: string | null
    eventType: $Enums.WebhookEventType | null
    externalAccountId: string | null
    externalEventId: string | null
    payloadVersion: number | null
    status: $Enums.WebhookEventStatus | null
    deliveryCount: number | null
    attemptCount: number | null
    receivedAt: Date | null
    lastReceivedAt: Date | null
    processingStartedAt: Date | null
    processedAt: Date | null
    lastErrorCode: string | null
    lastErrorMessage: string | null
  }

  export type WebhookEventCountAggregateOutputType = {
    id: number
    instagramAccountId: number
    eventType: number
    externalAccountId: number
    externalEventId: number
    payloadVersion: number
    normalizedPayload: number
    status: number
    deliveryCount: number
    attemptCount: number
    receivedAt: number
    lastReceivedAt: number
    processingStartedAt: number
    processedAt: number
    lastErrorCode: number
    lastErrorMessage: number
    _all: number
  }


  export type WebhookEventAvgAggregateInputType = {
    payloadVersion?: true
    deliveryCount?: true
    attemptCount?: true
  }

  export type WebhookEventSumAggregateInputType = {
    payloadVersion?: true
    deliveryCount?: true
    attemptCount?: true
  }

  export type WebhookEventMinAggregateInputType = {
    id?: true
    instagramAccountId?: true
    eventType?: true
    externalAccountId?: true
    externalEventId?: true
    payloadVersion?: true
    status?: true
    deliveryCount?: true
    attemptCount?: true
    receivedAt?: true
    lastReceivedAt?: true
    processingStartedAt?: true
    processedAt?: true
    lastErrorCode?: true
    lastErrorMessage?: true
  }

  export type WebhookEventMaxAggregateInputType = {
    id?: true
    instagramAccountId?: true
    eventType?: true
    externalAccountId?: true
    externalEventId?: true
    payloadVersion?: true
    status?: true
    deliveryCount?: true
    attemptCount?: true
    receivedAt?: true
    lastReceivedAt?: true
    processingStartedAt?: true
    processedAt?: true
    lastErrorCode?: true
    lastErrorMessage?: true
  }

  export type WebhookEventCountAggregateInputType = {
    id?: true
    instagramAccountId?: true
    eventType?: true
    externalAccountId?: true
    externalEventId?: true
    payloadVersion?: true
    normalizedPayload?: true
    status?: true
    deliveryCount?: true
    attemptCount?: true
    receivedAt?: true
    lastReceivedAt?: true
    processingStartedAt?: true
    processedAt?: true
    lastErrorCode?: true
    lastErrorMessage?: true
    _all?: true
  }

  export type WebhookEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookEvent to aggregate.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WebhookEvents
    **/
    _count?: true | WebhookEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WebhookEventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WebhookEventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WebhookEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WebhookEventMaxAggregateInputType
  }

  export type GetWebhookEventAggregateType<T extends WebhookEventAggregateArgs> = {
        [P in keyof T & keyof AggregateWebhookEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWebhookEvent[P]>
      : GetScalarType<T[P], AggregateWebhookEvent[P]>
  }




  export type WebhookEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WebhookEventWhereInput
    orderBy?: WebhookEventOrderByWithAggregationInput | WebhookEventOrderByWithAggregationInput[]
    by: WebhookEventScalarFieldEnum[] | WebhookEventScalarFieldEnum
    having?: WebhookEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WebhookEventCountAggregateInputType | true
    _avg?: WebhookEventAvgAggregateInputType
    _sum?: WebhookEventSumAggregateInputType
    _min?: WebhookEventMinAggregateInputType
    _max?: WebhookEventMaxAggregateInputType
  }

  export type WebhookEventGroupByOutputType = {
    id: string
    instagramAccountId: string | null
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion: number
    normalizedPayload: JsonValue
    status: $Enums.WebhookEventStatus
    deliveryCount: number
    attemptCount: number
    receivedAt: Date
    lastReceivedAt: Date
    processingStartedAt: Date | null
    processedAt: Date | null
    lastErrorCode: string | null
    lastErrorMessage: string | null
    _count: WebhookEventCountAggregateOutputType | null
    _avg: WebhookEventAvgAggregateOutputType | null
    _sum: WebhookEventSumAggregateOutputType | null
    _min: WebhookEventMinAggregateOutputType | null
    _max: WebhookEventMaxAggregateOutputType | null
  }

  type GetWebhookEventGroupByPayload<T extends WebhookEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WebhookEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WebhookEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WebhookEventGroupByOutputType[P]>
            : GetScalarType<T[P], WebhookEventGroupByOutputType[P]>
        }
      >
    >


  export type WebhookEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    eventType?: boolean
    externalAccountId?: boolean
    externalEventId?: boolean
    payloadVersion?: boolean
    normalizedPayload?: boolean
    status?: boolean
    deliveryCount?: boolean
    attemptCount?: boolean
    receivedAt?: boolean
    lastReceivedAt?: boolean
    processingStartedAt?: boolean
    processedAt?: boolean
    lastErrorCode?: boolean
    lastErrorMessage?: boolean
    instagramAccount?: boolean | WebhookEvent$instagramAccountArgs<ExtArgs>
    executionLog?: boolean | WebhookEvent$executionLogArgs<ExtArgs>
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    eventType?: boolean
    externalAccountId?: boolean
    externalEventId?: boolean
    payloadVersion?: boolean
    normalizedPayload?: boolean
    status?: boolean
    deliveryCount?: boolean
    attemptCount?: boolean
    receivedAt?: boolean
    lastReceivedAt?: boolean
    processingStartedAt?: boolean
    processedAt?: boolean
    lastErrorCode?: boolean
    lastErrorMessage?: boolean
    instagramAccount?: boolean | WebhookEvent$instagramAccountArgs<ExtArgs>
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instagramAccountId?: boolean
    eventType?: boolean
    externalAccountId?: boolean
    externalEventId?: boolean
    payloadVersion?: boolean
    normalizedPayload?: boolean
    status?: boolean
    deliveryCount?: boolean
    attemptCount?: boolean
    receivedAt?: boolean
    lastReceivedAt?: boolean
    processingStartedAt?: boolean
    processedAt?: boolean
    lastErrorCode?: boolean
    lastErrorMessage?: boolean
    instagramAccount?: boolean | WebhookEvent$instagramAccountArgs<ExtArgs>
  }, ExtArgs["result"]["webhookEvent"]>

  export type WebhookEventSelectScalar = {
    id?: boolean
    instagramAccountId?: boolean
    eventType?: boolean
    externalAccountId?: boolean
    externalEventId?: boolean
    payloadVersion?: boolean
    normalizedPayload?: boolean
    status?: boolean
    deliveryCount?: boolean
    attemptCount?: boolean
    receivedAt?: boolean
    lastReceivedAt?: boolean
    processingStartedAt?: boolean
    processedAt?: boolean
    lastErrorCode?: boolean
    lastErrorMessage?: boolean
  }

  export type WebhookEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "instagramAccountId" | "eventType" | "externalAccountId" | "externalEventId" | "payloadVersion" | "normalizedPayload" | "status" | "deliveryCount" | "attemptCount" | "receivedAt" | "lastReceivedAt" | "processingStartedAt" | "processedAt" | "lastErrorCode" | "lastErrorMessage", ExtArgs["result"]["webhookEvent"]>
  export type WebhookEventInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | WebhookEvent$instagramAccountArgs<ExtArgs>
    executionLog?: boolean | WebhookEvent$executionLogArgs<ExtArgs>
  }
  export type WebhookEventIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | WebhookEvent$instagramAccountArgs<ExtArgs>
  }
  export type WebhookEventIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instagramAccount?: boolean | WebhookEvent$instagramAccountArgs<ExtArgs>
  }

  export type $WebhookEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WebhookEvent"
    objects: {
      instagramAccount: Prisma.$InstagramAccountPayload<ExtArgs> | null
      executionLog: Prisma.$ExecutionLogPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      instagramAccountId: string | null
      eventType: $Enums.WebhookEventType
      externalAccountId: string
      externalEventId: string
      payloadVersion: number
      normalizedPayload: Prisma.JsonValue
      status: $Enums.WebhookEventStatus
      deliveryCount: number
      attemptCount: number
      receivedAt: Date
      lastReceivedAt: Date
      processingStartedAt: Date | null
      processedAt: Date | null
      lastErrorCode: string | null
      lastErrorMessage: string | null
    }, ExtArgs["result"]["webhookEvent"]>
    composites: {}
  }

  type WebhookEventGetPayload<S extends boolean | null | undefined | WebhookEventDefaultArgs> = $Result.GetResult<Prisma.$WebhookEventPayload, S>

  type WebhookEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WebhookEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WebhookEventCountAggregateInputType | true
    }

  export interface WebhookEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WebhookEvent'], meta: { name: 'WebhookEvent' } }
    /**
     * Find zero or one WebhookEvent that matches the filter.
     * @param {WebhookEventFindUniqueArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WebhookEventFindUniqueArgs>(args: SelectSubset<T, WebhookEventFindUniqueArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WebhookEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WebhookEventFindUniqueOrThrowArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WebhookEventFindUniqueOrThrowArgs>(args: SelectSubset<T, WebhookEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindFirstArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WebhookEventFindFirstArgs>(args?: SelectSubset<T, WebhookEventFindFirstArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WebhookEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindFirstOrThrowArgs} args - Arguments to find a WebhookEvent
     * @example
     * // Get one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WebhookEventFindFirstOrThrowArgs>(args?: SelectSubset<T, WebhookEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WebhookEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WebhookEvents
     * const webhookEvents = await prisma.webhookEvent.findMany()
     * 
     * // Get first 10 WebhookEvents
     * const webhookEvents = await prisma.webhookEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WebhookEventFindManyArgs>(args?: SelectSubset<T, WebhookEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WebhookEvent.
     * @param {WebhookEventCreateArgs} args - Arguments to create a WebhookEvent.
     * @example
     * // Create one WebhookEvent
     * const WebhookEvent = await prisma.webhookEvent.create({
     *   data: {
     *     // ... data to create a WebhookEvent
     *   }
     * })
     * 
     */
    create<T extends WebhookEventCreateArgs>(args: SelectSubset<T, WebhookEventCreateArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WebhookEvents.
     * @param {WebhookEventCreateManyArgs} args - Arguments to create many WebhookEvents.
     * @example
     * // Create many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WebhookEventCreateManyArgs>(args?: SelectSubset<T, WebhookEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WebhookEvents and returns the data saved in the database.
     * @param {WebhookEventCreateManyAndReturnArgs} args - Arguments to create many WebhookEvents.
     * @example
     * // Create many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WebhookEvents and only return the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WebhookEventCreateManyAndReturnArgs>(args?: SelectSubset<T, WebhookEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WebhookEvent.
     * @param {WebhookEventDeleteArgs} args - Arguments to delete one WebhookEvent.
     * @example
     * // Delete one WebhookEvent
     * const WebhookEvent = await prisma.webhookEvent.delete({
     *   where: {
     *     // ... filter to delete one WebhookEvent
     *   }
     * })
     * 
     */
    delete<T extends WebhookEventDeleteArgs>(args: SelectSubset<T, WebhookEventDeleteArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WebhookEvent.
     * @param {WebhookEventUpdateArgs} args - Arguments to update one WebhookEvent.
     * @example
     * // Update one WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WebhookEventUpdateArgs>(args: SelectSubset<T, WebhookEventUpdateArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WebhookEvents.
     * @param {WebhookEventDeleteManyArgs} args - Arguments to filter WebhookEvents to delete.
     * @example
     * // Delete a few WebhookEvents
     * const { count } = await prisma.webhookEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WebhookEventDeleteManyArgs>(args?: SelectSubset<T, WebhookEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WebhookEventUpdateManyArgs>(args: SelectSubset<T, WebhookEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WebhookEvents and returns the data updated in the database.
     * @param {WebhookEventUpdateManyAndReturnArgs} args - Arguments to update many WebhookEvents.
     * @example
     * // Update many WebhookEvents
     * const webhookEvent = await prisma.webhookEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WebhookEvents and only return the `id`
     * const webhookEventWithIdOnly = await prisma.webhookEvent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WebhookEventUpdateManyAndReturnArgs>(args: SelectSubset<T, WebhookEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WebhookEvent.
     * @param {WebhookEventUpsertArgs} args - Arguments to update or create a WebhookEvent.
     * @example
     * // Update or create a WebhookEvent
     * const webhookEvent = await prisma.webhookEvent.upsert({
     *   create: {
     *     // ... data to create a WebhookEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WebhookEvent we want to update
     *   }
     * })
     */
    upsert<T extends WebhookEventUpsertArgs>(args: SelectSubset<T, WebhookEventUpsertArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WebhookEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventCountArgs} args - Arguments to filter WebhookEvents to count.
     * @example
     * // Count the number of WebhookEvents
     * const count = await prisma.webhookEvent.count({
     *   where: {
     *     // ... the filter for the WebhookEvents we want to count
     *   }
     * })
    **/
    count<T extends WebhookEventCountArgs>(
      args?: Subset<T, WebhookEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WebhookEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WebhookEventAggregateArgs>(args: Subset<T, WebhookEventAggregateArgs>): Prisma.PrismaPromise<GetWebhookEventAggregateType<T>>

    /**
     * Group by WebhookEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WebhookEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WebhookEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WebhookEventGroupByArgs['orderBy'] }
        : { orderBy?: WebhookEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WebhookEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWebhookEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WebhookEvent model
   */
  readonly fields: WebhookEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WebhookEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WebhookEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    instagramAccount<T extends WebhookEvent$instagramAccountArgs<ExtArgs> = {}>(args?: Subset<T, WebhookEvent$instagramAccountArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    executionLog<T extends WebhookEvent$executionLogArgs<ExtArgs> = {}>(args?: Subset<T, WebhookEvent$executionLogArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WebhookEvent model
   */
  interface WebhookEventFieldRefs {
    readonly id: FieldRef<"WebhookEvent", 'String'>
    readonly instagramAccountId: FieldRef<"WebhookEvent", 'String'>
    readonly eventType: FieldRef<"WebhookEvent", 'WebhookEventType'>
    readonly externalAccountId: FieldRef<"WebhookEvent", 'String'>
    readonly externalEventId: FieldRef<"WebhookEvent", 'String'>
    readonly payloadVersion: FieldRef<"WebhookEvent", 'Int'>
    readonly normalizedPayload: FieldRef<"WebhookEvent", 'Json'>
    readonly status: FieldRef<"WebhookEvent", 'WebhookEventStatus'>
    readonly deliveryCount: FieldRef<"WebhookEvent", 'Int'>
    readonly attemptCount: FieldRef<"WebhookEvent", 'Int'>
    readonly receivedAt: FieldRef<"WebhookEvent", 'DateTime'>
    readonly lastReceivedAt: FieldRef<"WebhookEvent", 'DateTime'>
    readonly processingStartedAt: FieldRef<"WebhookEvent", 'DateTime'>
    readonly processedAt: FieldRef<"WebhookEvent", 'DateTime'>
    readonly lastErrorCode: FieldRef<"WebhookEvent", 'String'>
    readonly lastErrorMessage: FieldRef<"WebhookEvent", 'String'>
  }
    

  // Custom InputTypes
  /**
   * WebhookEvent findUnique
   */
  export type WebhookEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent findUniqueOrThrow
   */
  export type WebhookEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent findFirst
   */
  export type WebhookEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookEvents.
     */
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent findFirstOrThrow
   */
  export type WebhookEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WebhookEvent to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookEvents.
     */
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent findMany
   */
  export type WebhookEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * Filter, which WebhookEvents to fetch.
     */
    where?: WebhookEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WebhookEvents to fetch.
     */
    orderBy?: WebhookEventOrderByWithRelationInput | WebhookEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WebhookEvents.
     */
    cursor?: WebhookEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WebhookEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WebhookEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WebhookEvents.
     */
    distinct?: WebhookEventScalarFieldEnum | WebhookEventScalarFieldEnum[]
  }

  /**
   * WebhookEvent create
   */
  export type WebhookEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * The data needed to create a WebhookEvent.
     */
    data: XOR<WebhookEventCreateInput, WebhookEventUncheckedCreateInput>
  }

  /**
   * WebhookEvent createMany
   */
  export type WebhookEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WebhookEvents.
     */
    data: WebhookEventCreateManyInput | WebhookEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WebhookEvent createManyAndReturn
   */
  export type WebhookEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data used to create many WebhookEvents.
     */
    data: WebhookEventCreateManyInput | WebhookEventCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WebhookEvent update
   */
  export type WebhookEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * The data needed to update a WebhookEvent.
     */
    data: XOR<WebhookEventUpdateInput, WebhookEventUncheckedUpdateInput>
    /**
     * Choose, which WebhookEvent to update.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent updateMany
   */
  export type WebhookEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WebhookEvents.
     */
    data: XOR<WebhookEventUpdateManyMutationInput, WebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which WebhookEvents to update
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to update.
     */
    limit?: number
  }

  /**
   * WebhookEvent updateManyAndReturn
   */
  export type WebhookEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * The data used to update WebhookEvents.
     */
    data: XOR<WebhookEventUpdateManyMutationInput, WebhookEventUncheckedUpdateManyInput>
    /**
     * Filter which WebhookEvents to update
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WebhookEvent upsert
   */
  export type WebhookEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * The filter to search for the WebhookEvent to update in case it exists.
     */
    where: WebhookEventWhereUniqueInput
    /**
     * In case the WebhookEvent found by the `where` argument doesn't exist, create a new WebhookEvent with this data.
     */
    create: XOR<WebhookEventCreateInput, WebhookEventUncheckedCreateInput>
    /**
     * In case the WebhookEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WebhookEventUpdateInput, WebhookEventUncheckedUpdateInput>
  }

  /**
   * WebhookEvent delete
   */
  export type WebhookEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
    /**
     * Filter which WebhookEvent to delete.
     */
    where: WebhookEventWhereUniqueInput
  }

  /**
   * WebhookEvent deleteMany
   */
  export type WebhookEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WebhookEvents to delete
     */
    where?: WebhookEventWhereInput
    /**
     * Limit how many WebhookEvents to delete.
     */
    limit?: number
  }

  /**
   * WebhookEvent.instagramAccount
   */
  export type WebhookEvent$instagramAccountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstagramAccount
     */
    select?: InstagramAccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InstagramAccount
     */
    omit?: InstagramAccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstagramAccountInclude<ExtArgs> | null
    where?: InstagramAccountWhereInput
  }

  /**
   * WebhookEvent.executionLog
   */
  export type WebhookEvent$executionLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    where?: ExecutionLogWhereInput
  }

  /**
   * WebhookEvent without action
   */
  export type WebhookEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WebhookEvent
     */
    select?: WebhookEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WebhookEvent
     */
    omit?: WebhookEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WebhookEventInclude<ExtArgs> | null
  }


  /**
   * Model ExecutionLog
   */

  export type AggregateExecutionLog = {
    _count: ExecutionLogCountAggregateOutputType | null
    _avg: ExecutionLogAvgAggregateOutputType | null
    _sum: ExecutionLogSumAggregateOutputType | null
    _min: ExecutionLogMinAggregateOutputType | null
    _max: ExecutionLogMaxAggregateOutputType | null
  }

  export type ExecutionLogAvgAggregateOutputType = {
    attemptCount: number | null
    durationMs: number | null
  }

  export type ExecutionLogSumAggregateOutputType = {
    attemptCount: number | null
    durationMs: number | null
  }

  export type ExecutionLogMinAggregateOutputType = {
    id: string | null
    webhookEventId: string | null
    instagramAccountId: string | null
    automationRuleId: string | null
    defaultReplyConfigId: string | null
    externalRecipientId: string | null
    status: $Enums.ExecutionStatus | null
    metaMessageId: string | null
    attemptCount: number | null
    errorCode: string | null
    errorMessage: string | null
    startedAt: Date | null
    completedAt: Date | null
    durationMs: number | null
  }

  export type ExecutionLogMaxAggregateOutputType = {
    id: string | null
    webhookEventId: string | null
    instagramAccountId: string | null
    automationRuleId: string | null
    defaultReplyConfigId: string | null
    externalRecipientId: string | null
    status: $Enums.ExecutionStatus | null
    metaMessageId: string | null
    attemptCount: number | null
    errorCode: string | null
    errorMessage: string | null
    startedAt: Date | null
    completedAt: Date | null
    durationMs: number | null
  }

  export type ExecutionLogCountAggregateOutputType = {
    id: number
    webhookEventId: number
    instagramAccountId: number
    automationRuleId: number
    defaultReplyConfigId: number
    externalRecipientId: number
    status: number
    metaMessageId: number
    attemptCount: number
    errorCode: number
    errorMessage: number
    startedAt: number
    completedAt: number
    durationMs: number
    _all: number
  }


  export type ExecutionLogAvgAggregateInputType = {
    attemptCount?: true
    durationMs?: true
  }

  export type ExecutionLogSumAggregateInputType = {
    attemptCount?: true
    durationMs?: true
  }

  export type ExecutionLogMinAggregateInputType = {
    id?: true
    webhookEventId?: true
    instagramAccountId?: true
    automationRuleId?: true
    defaultReplyConfigId?: true
    externalRecipientId?: true
    status?: true
    metaMessageId?: true
    attemptCount?: true
    errorCode?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    durationMs?: true
  }

  export type ExecutionLogMaxAggregateInputType = {
    id?: true
    webhookEventId?: true
    instagramAccountId?: true
    automationRuleId?: true
    defaultReplyConfigId?: true
    externalRecipientId?: true
    status?: true
    metaMessageId?: true
    attemptCount?: true
    errorCode?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    durationMs?: true
  }

  export type ExecutionLogCountAggregateInputType = {
    id?: true
    webhookEventId?: true
    instagramAccountId?: true
    automationRuleId?: true
    defaultReplyConfigId?: true
    externalRecipientId?: true
    status?: true
    metaMessageId?: true
    attemptCount?: true
    errorCode?: true
    errorMessage?: true
    startedAt?: true
    completedAt?: true
    durationMs?: true
    _all?: true
  }

  export type ExecutionLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExecutionLog to aggregate.
     */
    where?: ExecutionLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExecutionLogs to fetch.
     */
    orderBy?: ExecutionLogOrderByWithRelationInput | ExecutionLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExecutionLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExecutionLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExecutionLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExecutionLogs
    **/
    _count?: true | ExecutionLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExecutionLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExecutionLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExecutionLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExecutionLogMaxAggregateInputType
  }

  export type GetExecutionLogAggregateType<T extends ExecutionLogAggregateArgs> = {
        [P in keyof T & keyof AggregateExecutionLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExecutionLog[P]>
      : GetScalarType<T[P], AggregateExecutionLog[P]>
  }




  export type ExecutionLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExecutionLogWhereInput
    orderBy?: ExecutionLogOrderByWithAggregationInput | ExecutionLogOrderByWithAggregationInput[]
    by: ExecutionLogScalarFieldEnum[] | ExecutionLogScalarFieldEnum
    having?: ExecutionLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExecutionLogCountAggregateInputType | true
    _avg?: ExecutionLogAvgAggregateInputType
    _sum?: ExecutionLogSumAggregateInputType
    _min?: ExecutionLogMinAggregateInputType
    _max?: ExecutionLogMaxAggregateInputType
  }

  export type ExecutionLogGroupByOutputType = {
    id: string
    webhookEventId: string
    instagramAccountId: string
    automationRuleId: string | null
    defaultReplyConfigId: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId: string | null
    attemptCount: number
    errorCode: string | null
    errorMessage: string | null
    startedAt: Date
    completedAt: Date | null
    durationMs: number | null
    _count: ExecutionLogCountAggregateOutputType | null
    _avg: ExecutionLogAvgAggregateOutputType | null
    _sum: ExecutionLogSumAggregateOutputType | null
    _min: ExecutionLogMinAggregateOutputType | null
    _max: ExecutionLogMaxAggregateOutputType | null
  }

  type GetExecutionLogGroupByPayload<T extends ExecutionLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExecutionLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExecutionLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExecutionLogGroupByOutputType[P]>
            : GetScalarType<T[P], ExecutionLogGroupByOutputType[P]>
        }
      >
    >


  export type ExecutionLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    webhookEventId?: boolean
    instagramAccountId?: boolean
    automationRuleId?: boolean
    defaultReplyConfigId?: boolean
    externalRecipientId?: boolean
    status?: boolean
    metaMessageId?: boolean
    attemptCount?: boolean
    errorCode?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    durationMs?: boolean
    webhookEvent?: boolean | WebhookEventDefaultArgs<ExtArgs>
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    automationRule?: boolean | ExecutionLog$automationRuleArgs<ExtArgs>
    defaultReplyConfig?: boolean | ExecutionLog$defaultReplyConfigArgs<ExtArgs>
  }, ExtArgs["result"]["executionLog"]>

  export type ExecutionLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    webhookEventId?: boolean
    instagramAccountId?: boolean
    automationRuleId?: boolean
    defaultReplyConfigId?: boolean
    externalRecipientId?: boolean
    status?: boolean
    metaMessageId?: boolean
    attemptCount?: boolean
    errorCode?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    durationMs?: boolean
    webhookEvent?: boolean | WebhookEventDefaultArgs<ExtArgs>
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    automationRule?: boolean | ExecutionLog$automationRuleArgs<ExtArgs>
    defaultReplyConfig?: boolean | ExecutionLog$defaultReplyConfigArgs<ExtArgs>
  }, ExtArgs["result"]["executionLog"]>

  export type ExecutionLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    webhookEventId?: boolean
    instagramAccountId?: boolean
    automationRuleId?: boolean
    defaultReplyConfigId?: boolean
    externalRecipientId?: boolean
    status?: boolean
    metaMessageId?: boolean
    attemptCount?: boolean
    errorCode?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    durationMs?: boolean
    webhookEvent?: boolean | WebhookEventDefaultArgs<ExtArgs>
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    automationRule?: boolean | ExecutionLog$automationRuleArgs<ExtArgs>
    defaultReplyConfig?: boolean | ExecutionLog$defaultReplyConfigArgs<ExtArgs>
  }, ExtArgs["result"]["executionLog"]>

  export type ExecutionLogSelectScalar = {
    id?: boolean
    webhookEventId?: boolean
    instagramAccountId?: boolean
    automationRuleId?: boolean
    defaultReplyConfigId?: boolean
    externalRecipientId?: boolean
    status?: boolean
    metaMessageId?: boolean
    attemptCount?: boolean
    errorCode?: boolean
    errorMessage?: boolean
    startedAt?: boolean
    completedAt?: boolean
    durationMs?: boolean
  }

  export type ExecutionLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "webhookEventId" | "instagramAccountId" | "automationRuleId" | "defaultReplyConfigId" | "externalRecipientId" | "status" | "metaMessageId" | "attemptCount" | "errorCode" | "errorMessage" | "startedAt" | "completedAt" | "durationMs", ExtArgs["result"]["executionLog"]>
  export type ExecutionLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    webhookEvent?: boolean | WebhookEventDefaultArgs<ExtArgs>
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    automationRule?: boolean | ExecutionLog$automationRuleArgs<ExtArgs>
    defaultReplyConfig?: boolean | ExecutionLog$defaultReplyConfigArgs<ExtArgs>
  }
  export type ExecutionLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    webhookEvent?: boolean | WebhookEventDefaultArgs<ExtArgs>
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    automationRule?: boolean | ExecutionLog$automationRuleArgs<ExtArgs>
    defaultReplyConfig?: boolean | ExecutionLog$defaultReplyConfigArgs<ExtArgs>
  }
  export type ExecutionLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    webhookEvent?: boolean | WebhookEventDefaultArgs<ExtArgs>
    instagramAccount?: boolean | InstagramAccountDefaultArgs<ExtArgs>
    automationRule?: boolean | ExecutionLog$automationRuleArgs<ExtArgs>
    defaultReplyConfig?: boolean | ExecutionLog$defaultReplyConfigArgs<ExtArgs>
  }

  export type $ExecutionLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExecutionLog"
    objects: {
      webhookEvent: Prisma.$WebhookEventPayload<ExtArgs>
      instagramAccount: Prisma.$InstagramAccountPayload<ExtArgs>
      automationRule: Prisma.$AutomationRulePayload<ExtArgs> | null
      defaultReplyConfig: Prisma.$DefaultReplyConfigPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      webhookEventId: string
      instagramAccountId: string
      automationRuleId: string | null
      defaultReplyConfigId: string | null
      externalRecipientId: string
      status: $Enums.ExecutionStatus
      metaMessageId: string | null
      attemptCount: number
      errorCode: string | null
      errorMessage: string | null
      startedAt: Date
      completedAt: Date | null
      durationMs: number | null
    }, ExtArgs["result"]["executionLog"]>
    composites: {}
  }

  type ExecutionLogGetPayload<S extends boolean | null | undefined | ExecutionLogDefaultArgs> = $Result.GetResult<Prisma.$ExecutionLogPayload, S>

  type ExecutionLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExecutionLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExecutionLogCountAggregateInputType | true
    }

  export interface ExecutionLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExecutionLog'], meta: { name: 'ExecutionLog' } }
    /**
     * Find zero or one ExecutionLog that matches the filter.
     * @param {ExecutionLogFindUniqueArgs} args - Arguments to find a ExecutionLog
     * @example
     * // Get one ExecutionLog
     * const executionLog = await prisma.executionLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExecutionLogFindUniqueArgs>(args: SelectSubset<T, ExecutionLogFindUniqueArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExecutionLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExecutionLogFindUniqueOrThrowArgs} args - Arguments to find a ExecutionLog
     * @example
     * // Get one ExecutionLog
     * const executionLog = await prisma.executionLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExecutionLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ExecutionLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExecutionLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExecutionLogFindFirstArgs} args - Arguments to find a ExecutionLog
     * @example
     * // Get one ExecutionLog
     * const executionLog = await prisma.executionLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExecutionLogFindFirstArgs>(args?: SelectSubset<T, ExecutionLogFindFirstArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExecutionLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExecutionLogFindFirstOrThrowArgs} args - Arguments to find a ExecutionLog
     * @example
     * // Get one ExecutionLog
     * const executionLog = await prisma.executionLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExecutionLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ExecutionLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExecutionLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExecutionLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExecutionLogs
     * const executionLogs = await prisma.executionLog.findMany()
     * 
     * // Get first 10 ExecutionLogs
     * const executionLogs = await prisma.executionLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const executionLogWithIdOnly = await prisma.executionLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExecutionLogFindManyArgs>(args?: SelectSubset<T, ExecutionLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExecutionLog.
     * @param {ExecutionLogCreateArgs} args - Arguments to create a ExecutionLog.
     * @example
     * // Create one ExecutionLog
     * const ExecutionLog = await prisma.executionLog.create({
     *   data: {
     *     // ... data to create a ExecutionLog
     *   }
     * })
     * 
     */
    create<T extends ExecutionLogCreateArgs>(args: SelectSubset<T, ExecutionLogCreateArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExecutionLogs.
     * @param {ExecutionLogCreateManyArgs} args - Arguments to create many ExecutionLogs.
     * @example
     * // Create many ExecutionLogs
     * const executionLog = await prisma.executionLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExecutionLogCreateManyArgs>(args?: SelectSubset<T, ExecutionLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExecutionLogs and returns the data saved in the database.
     * @param {ExecutionLogCreateManyAndReturnArgs} args - Arguments to create many ExecutionLogs.
     * @example
     * // Create many ExecutionLogs
     * const executionLog = await prisma.executionLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExecutionLogs and only return the `id`
     * const executionLogWithIdOnly = await prisma.executionLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExecutionLogCreateManyAndReturnArgs>(args?: SelectSubset<T, ExecutionLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExecutionLog.
     * @param {ExecutionLogDeleteArgs} args - Arguments to delete one ExecutionLog.
     * @example
     * // Delete one ExecutionLog
     * const ExecutionLog = await prisma.executionLog.delete({
     *   where: {
     *     // ... filter to delete one ExecutionLog
     *   }
     * })
     * 
     */
    delete<T extends ExecutionLogDeleteArgs>(args: SelectSubset<T, ExecutionLogDeleteArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExecutionLog.
     * @param {ExecutionLogUpdateArgs} args - Arguments to update one ExecutionLog.
     * @example
     * // Update one ExecutionLog
     * const executionLog = await prisma.executionLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExecutionLogUpdateArgs>(args: SelectSubset<T, ExecutionLogUpdateArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExecutionLogs.
     * @param {ExecutionLogDeleteManyArgs} args - Arguments to filter ExecutionLogs to delete.
     * @example
     * // Delete a few ExecutionLogs
     * const { count } = await prisma.executionLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExecutionLogDeleteManyArgs>(args?: SelectSubset<T, ExecutionLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExecutionLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExecutionLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExecutionLogs
     * const executionLog = await prisma.executionLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExecutionLogUpdateManyArgs>(args: SelectSubset<T, ExecutionLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExecutionLogs and returns the data updated in the database.
     * @param {ExecutionLogUpdateManyAndReturnArgs} args - Arguments to update many ExecutionLogs.
     * @example
     * // Update many ExecutionLogs
     * const executionLog = await prisma.executionLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExecutionLogs and only return the `id`
     * const executionLogWithIdOnly = await prisma.executionLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExecutionLogUpdateManyAndReturnArgs>(args: SelectSubset<T, ExecutionLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExecutionLog.
     * @param {ExecutionLogUpsertArgs} args - Arguments to update or create a ExecutionLog.
     * @example
     * // Update or create a ExecutionLog
     * const executionLog = await prisma.executionLog.upsert({
     *   create: {
     *     // ... data to create a ExecutionLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExecutionLog we want to update
     *   }
     * })
     */
    upsert<T extends ExecutionLogUpsertArgs>(args: SelectSubset<T, ExecutionLogUpsertArgs<ExtArgs>>): Prisma__ExecutionLogClient<$Result.GetResult<Prisma.$ExecutionLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExecutionLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExecutionLogCountArgs} args - Arguments to filter ExecutionLogs to count.
     * @example
     * // Count the number of ExecutionLogs
     * const count = await prisma.executionLog.count({
     *   where: {
     *     // ... the filter for the ExecutionLogs we want to count
     *   }
     * })
    **/
    count<T extends ExecutionLogCountArgs>(
      args?: Subset<T, ExecutionLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExecutionLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExecutionLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExecutionLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExecutionLogAggregateArgs>(args: Subset<T, ExecutionLogAggregateArgs>): Prisma.PrismaPromise<GetExecutionLogAggregateType<T>>

    /**
     * Group by ExecutionLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExecutionLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExecutionLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExecutionLogGroupByArgs['orderBy'] }
        : { orderBy?: ExecutionLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExecutionLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExecutionLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExecutionLog model
   */
  readonly fields: ExecutionLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExecutionLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExecutionLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    webhookEvent<T extends WebhookEventDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WebhookEventDefaultArgs<ExtArgs>>): Prisma__WebhookEventClient<$Result.GetResult<Prisma.$WebhookEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    instagramAccount<T extends InstagramAccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InstagramAccountDefaultArgs<ExtArgs>>): Prisma__InstagramAccountClient<$Result.GetResult<Prisma.$InstagramAccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    automationRule<T extends ExecutionLog$automationRuleArgs<ExtArgs> = {}>(args?: Subset<T, ExecutionLog$automationRuleArgs<ExtArgs>>): Prisma__AutomationRuleClient<$Result.GetResult<Prisma.$AutomationRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    defaultReplyConfig<T extends ExecutionLog$defaultReplyConfigArgs<ExtArgs> = {}>(args?: Subset<T, ExecutionLog$defaultReplyConfigArgs<ExtArgs>>): Prisma__DefaultReplyConfigClient<$Result.GetResult<Prisma.$DefaultReplyConfigPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExecutionLog model
   */
  interface ExecutionLogFieldRefs {
    readonly id: FieldRef<"ExecutionLog", 'String'>
    readonly webhookEventId: FieldRef<"ExecutionLog", 'String'>
    readonly instagramAccountId: FieldRef<"ExecutionLog", 'String'>
    readonly automationRuleId: FieldRef<"ExecutionLog", 'String'>
    readonly defaultReplyConfigId: FieldRef<"ExecutionLog", 'String'>
    readonly externalRecipientId: FieldRef<"ExecutionLog", 'String'>
    readonly status: FieldRef<"ExecutionLog", 'ExecutionStatus'>
    readonly metaMessageId: FieldRef<"ExecutionLog", 'String'>
    readonly attemptCount: FieldRef<"ExecutionLog", 'Int'>
    readonly errorCode: FieldRef<"ExecutionLog", 'String'>
    readonly errorMessage: FieldRef<"ExecutionLog", 'String'>
    readonly startedAt: FieldRef<"ExecutionLog", 'DateTime'>
    readonly completedAt: FieldRef<"ExecutionLog", 'DateTime'>
    readonly durationMs: FieldRef<"ExecutionLog", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * ExecutionLog findUnique
   */
  export type ExecutionLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * Filter, which ExecutionLog to fetch.
     */
    where: ExecutionLogWhereUniqueInput
  }

  /**
   * ExecutionLog findUniqueOrThrow
   */
  export type ExecutionLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * Filter, which ExecutionLog to fetch.
     */
    where: ExecutionLogWhereUniqueInput
  }

  /**
   * ExecutionLog findFirst
   */
  export type ExecutionLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * Filter, which ExecutionLog to fetch.
     */
    where?: ExecutionLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExecutionLogs to fetch.
     */
    orderBy?: ExecutionLogOrderByWithRelationInput | ExecutionLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExecutionLogs.
     */
    cursor?: ExecutionLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExecutionLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExecutionLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExecutionLogs.
     */
    distinct?: ExecutionLogScalarFieldEnum | ExecutionLogScalarFieldEnum[]
  }

  /**
   * ExecutionLog findFirstOrThrow
   */
  export type ExecutionLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * Filter, which ExecutionLog to fetch.
     */
    where?: ExecutionLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExecutionLogs to fetch.
     */
    orderBy?: ExecutionLogOrderByWithRelationInput | ExecutionLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExecutionLogs.
     */
    cursor?: ExecutionLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExecutionLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExecutionLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExecutionLogs.
     */
    distinct?: ExecutionLogScalarFieldEnum | ExecutionLogScalarFieldEnum[]
  }

  /**
   * ExecutionLog findMany
   */
  export type ExecutionLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * Filter, which ExecutionLogs to fetch.
     */
    where?: ExecutionLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExecutionLogs to fetch.
     */
    orderBy?: ExecutionLogOrderByWithRelationInput | ExecutionLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExecutionLogs.
     */
    cursor?: ExecutionLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExecutionLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExecutionLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExecutionLogs.
     */
    distinct?: ExecutionLogScalarFieldEnum | ExecutionLogScalarFieldEnum[]
  }

  /**
   * ExecutionLog create
   */
  export type ExecutionLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * The data needed to create a ExecutionLog.
     */
    data: XOR<ExecutionLogCreateInput, ExecutionLogUncheckedCreateInput>
  }

  /**
   * ExecutionLog createMany
   */
  export type ExecutionLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExecutionLogs.
     */
    data: ExecutionLogCreateManyInput | ExecutionLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExecutionLog createManyAndReturn
   */
  export type ExecutionLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * The data used to create many ExecutionLogs.
     */
    data: ExecutionLogCreateManyInput | ExecutionLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExecutionLog update
   */
  export type ExecutionLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * The data needed to update a ExecutionLog.
     */
    data: XOR<ExecutionLogUpdateInput, ExecutionLogUncheckedUpdateInput>
    /**
     * Choose, which ExecutionLog to update.
     */
    where: ExecutionLogWhereUniqueInput
  }

  /**
   * ExecutionLog updateMany
   */
  export type ExecutionLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExecutionLogs.
     */
    data: XOR<ExecutionLogUpdateManyMutationInput, ExecutionLogUncheckedUpdateManyInput>
    /**
     * Filter which ExecutionLogs to update
     */
    where?: ExecutionLogWhereInput
    /**
     * Limit how many ExecutionLogs to update.
     */
    limit?: number
  }

  /**
   * ExecutionLog updateManyAndReturn
   */
  export type ExecutionLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * The data used to update ExecutionLogs.
     */
    data: XOR<ExecutionLogUpdateManyMutationInput, ExecutionLogUncheckedUpdateManyInput>
    /**
     * Filter which ExecutionLogs to update
     */
    where?: ExecutionLogWhereInput
    /**
     * Limit how many ExecutionLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExecutionLog upsert
   */
  export type ExecutionLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * The filter to search for the ExecutionLog to update in case it exists.
     */
    where: ExecutionLogWhereUniqueInput
    /**
     * In case the ExecutionLog found by the `where` argument doesn't exist, create a new ExecutionLog with this data.
     */
    create: XOR<ExecutionLogCreateInput, ExecutionLogUncheckedCreateInput>
    /**
     * In case the ExecutionLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExecutionLogUpdateInput, ExecutionLogUncheckedUpdateInput>
  }

  /**
   * ExecutionLog delete
   */
  export type ExecutionLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
    /**
     * Filter which ExecutionLog to delete.
     */
    where: ExecutionLogWhereUniqueInput
  }

  /**
   * ExecutionLog deleteMany
   */
  export type ExecutionLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExecutionLogs to delete
     */
    where?: ExecutionLogWhereInput
    /**
     * Limit how many ExecutionLogs to delete.
     */
    limit?: number
  }

  /**
   * ExecutionLog.automationRule
   */
  export type ExecutionLog$automationRuleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AutomationRule
     */
    select?: AutomationRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AutomationRule
     */
    omit?: AutomationRuleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AutomationRuleInclude<ExtArgs> | null
    where?: AutomationRuleWhereInput
  }

  /**
   * ExecutionLog.defaultReplyConfig
   */
  export type ExecutionLog$defaultReplyConfigArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DefaultReplyConfig
     */
    select?: DefaultReplyConfigSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DefaultReplyConfig
     */
    omit?: DefaultReplyConfigOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DefaultReplyConfigInclude<ExtArgs> | null
    where?: DefaultReplyConfigWhereInput
  }

  /**
   * ExecutionLog without action
   */
  export type ExecutionLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExecutionLog
     */
    select?: ExecutionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExecutionLog
     */
    omit?: ExecutionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExecutionLogInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    clerkUserId: 'clerkUserId',
    primaryEmail: 'primaryEmail',
    displayName: 'displayName',
    avatarUrl: 'avatarUrl',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const InstagramOAuthStateScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    stateHash: 'stateHash',
    returnRoute: 'returnRoute',
    accountId: 'accountId',
    expiresAt: 'expiresAt',
    consumedAt: 'consumedAt',
    createdAt: 'createdAt'
  };

  export type InstagramOAuthStateScalarFieldEnum = (typeof InstagramOAuthStateScalarFieldEnum)[keyof typeof InstagramOAuthStateScalarFieldEnum]


  export const InstagramAccountScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    instagramUserId: 'instagramUserId',
    instagramWebhookUserId: 'instagramWebhookUserId',
    username: 'username',
    tokenCiphertext: 'tokenCiphertext',
    tokenIv: 'tokenIv',
    tokenAuthTag: 'tokenAuthTag',
    tokenKeyVersion: 'tokenKeyVersion',
    tokenExpiresAt: 'tokenExpiresAt',
    tokenScopes: 'tokenScopes',
    connectionStatus: 'connectionStatus',
    connectedAt: 'connectedAt',
    lastValidatedAt: 'lastValidatedAt',
    disconnectedAt: 'disconnectedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InstagramAccountScalarFieldEnum = (typeof InstagramAccountScalarFieldEnum)[keyof typeof InstagramAccountScalarFieldEnum]


  export const AutomationRuleScalarFieldEnum: {
    id: 'id',
    instagramAccountId: 'instagramAccountId',
    triggerType: 'triggerType',
    postId: 'postId',
    keyword: 'keyword',
    keywordNormalized: 'keywordNormalized',
    replyMessage: 'replyMessage',
    linkUrl: 'linkUrl',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AutomationRuleScalarFieldEnum = (typeof AutomationRuleScalarFieldEnum)[keyof typeof AutomationRuleScalarFieldEnum]


  export const DefaultReplyConfigScalarFieldEnum: {
    id: 'id',
    instagramAccountId: 'instagramAccountId',
    enabled: 'enabled',
    replyMessage: 'replyMessage',
    linkUrl: 'linkUrl',
    cooldownSeconds: 'cooldownSeconds',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DefaultReplyConfigScalarFieldEnum = (typeof DefaultReplyConfigScalarFieldEnum)[keyof typeof DefaultReplyConfigScalarFieldEnum]


  export const DefaultReplyRecipientStateScalarFieldEnum: {
    id: 'id',
    instagramAccountId: 'instagramAccountId',
    externalRecipientId: 'externalRecipientId',
    blockedUntil: 'blockedUntil',
    lastAttemptAt: 'lastAttemptAt',
    lastSentAt: 'lastSentAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DefaultReplyRecipientStateScalarFieldEnum = (typeof DefaultReplyRecipientStateScalarFieldEnum)[keyof typeof DefaultReplyRecipientStateScalarFieldEnum]


  export const WebhookEventScalarFieldEnum: {
    id: 'id',
    instagramAccountId: 'instagramAccountId',
    eventType: 'eventType',
    externalAccountId: 'externalAccountId',
    externalEventId: 'externalEventId',
    payloadVersion: 'payloadVersion',
    normalizedPayload: 'normalizedPayload',
    status: 'status',
    deliveryCount: 'deliveryCount',
    attemptCount: 'attemptCount',
    receivedAt: 'receivedAt',
    lastReceivedAt: 'lastReceivedAt',
    processingStartedAt: 'processingStartedAt',
    processedAt: 'processedAt',
    lastErrorCode: 'lastErrorCode',
    lastErrorMessage: 'lastErrorMessage'
  };

  export type WebhookEventScalarFieldEnum = (typeof WebhookEventScalarFieldEnum)[keyof typeof WebhookEventScalarFieldEnum]


  export const ExecutionLogScalarFieldEnum: {
    id: 'id',
    webhookEventId: 'webhookEventId',
    instagramAccountId: 'instagramAccountId',
    automationRuleId: 'automationRuleId',
    defaultReplyConfigId: 'defaultReplyConfigId',
    externalRecipientId: 'externalRecipientId',
    status: 'status',
    metaMessageId: 'metaMessageId',
    attemptCount: 'attemptCount',
    errorCode: 'errorCode',
    errorMessage: 'errorMessage',
    startedAt: 'startedAt',
    completedAt: 'completedAt',
    durationMs: 'durationMs'
  };

  export type ExecutionLogScalarFieldEnum = (typeof ExecutionLogScalarFieldEnum)[keyof typeof ExecutionLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'InstagramConnectionStatus'
   */
  export type EnumInstagramConnectionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InstagramConnectionStatus'>
    


  /**
   * Reference to a field of type 'InstagramConnectionStatus[]'
   */
  export type ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InstagramConnectionStatus[]'>
    


  /**
   * Reference to a field of type 'RuleTriggerType'
   */
  export type EnumRuleTriggerTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RuleTriggerType'>
    


  /**
   * Reference to a field of type 'RuleTriggerType[]'
   */
  export type ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RuleTriggerType[]'>
    


  /**
   * Reference to a field of type 'RuleStatus'
   */
  export type EnumRuleStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RuleStatus'>
    


  /**
   * Reference to a field of type 'RuleStatus[]'
   */
  export type ListEnumRuleStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RuleStatus[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'WebhookEventType'
   */
  export type EnumWebhookEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookEventType'>
    


  /**
   * Reference to a field of type 'WebhookEventType[]'
   */
  export type ListEnumWebhookEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookEventType[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'WebhookEventStatus'
   */
  export type EnumWebhookEventStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookEventStatus'>
    


  /**
   * Reference to a field of type 'WebhookEventStatus[]'
   */
  export type ListEnumWebhookEventStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WebhookEventStatus[]'>
    


  /**
   * Reference to a field of type 'ExecutionStatus'
   */
  export type EnumExecutionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ExecutionStatus'>
    


  /**
   * Reference to a field of type 'ExecutionStatus[]'
   */
  export type ListEnumExecutionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ExecutionStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    clerkUserId?: StringFilter<"User"> | string
    primaryEmail?: StringNullableFilter<"User"> | string | null
    displayName?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    deletedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    instagramAccounts?: InstagramAccountListRelationFilter
    instagramOAuthStates?: InstagramOAuthStateListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    clerkUserId?: SortOrder
    primaryEmail?: SortOrderInput | SortOrder
    displayName?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    instagramAccounts?: InstagramAccountOrderByRelationAggregateInput
    instagramOAuthStates?: InstagramOAuthStateOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    clerkUserId?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    primaryEmail?: StringNullableFilter<"User"> | string | null
    displayName?: StringNullableFilter<"User"> | string | null
    avatarUrl?: StringNullableFilter<"User"> | string | null
    deletedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    instagramAccounts?: InstagramAccountListRelationFilter
    instagramOAuthStates?: InstagramOAuthStateListRelationFilter
  }, "id" | "clerkUserId">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    clerkUserId?: SortOrder
    primaryEmail?: SortOrderInput | SortOrder
    displayName?: SortOrderInput | SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    clerkUserId?: StringWithAggregatesFilter<"User"> | string
    primaryEmail?: StringNullableWithAggregatesFilter<"User"> | string | null
    displayName?: StringNullableWithAggregatesFilter<"User"> | string | null
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type InstagramOAuthStateWhereInput = {
    AND?: InstagramOAuthStateWhereInput | InstagramOAuthStateWhereInput[]
    OR?: InstagramOAuthStateWhereInput[]
    NOT?: InstagramOAuthStateWhereInput | InstagramOAuthStateWhereInput[]
    id?: StringFilter<"InstagramOAuthState"> | string
    userId?: StringFilter<"InstagramOAuthState"> | string
    stateHash?: StringFilter<"InstagramOAuthState"> | string
    returnRoute?: StringFilter<"InstagramOAuthState"> | string
    accountId?: StringNullableFilter<"InstagramOAuthState"> | string | null
    expiresAt?: DateTimeFilter<"InstagramOAuthState"> | Date | string
    consumedAt?: DateTimeNullableFilter<"InstagramOAuthState"> | Date | string | null
    createdAt?: DateTimeFilter<"InstagramOAuthState"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type InstagramOAuthStateOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    stateHash?: SortOrder
    returnRoute?: SortOrder
    accountId?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type InstagramOAuthStateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    stateHash?: string
    AND?: InstagramOAuthStateWhereInput | InstagramOAuthStateWhereInput[]
    OR?: InstagramOAuthStateWhereInput[]
    NOT?: InstagramOAuthStateWhereInput | InstagramOAuthStateWhereInput[]
    userId?: StringFilter<"InstagramOAuthState"> | string
    returnRoute?: StringFilter<"InstagramOAuthState"> | string
    accountId?: StringNullableFilter<"InstagramOAuthState"> | string | null
    expiresAt?: DateTimeFilter<"InstagramOAuthState"> | Date | string
    consumedAt?: DateTimeNullableFilter<"InstagramOAuthState"> | Date | string | null
    createdAt?: DateTimeFilter<"InstagramOAuthState"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "stateHash">

  export type InstagramOAuthStateOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    stateHash?: SortOrder
    returnRoute?: SortOrder
    accountId?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: InstagramOAuthStateCountOrderByAggregateInput
    _max?: InstagramOAuthStateMaxOrderByAggregateInput
    _min?: InstagramOAuthStateMinOrderByAggregateInput
  }

  export type InstagramOAuthStateScalarWhereWithAggregatesInput = {
    AND?: InstagramOAuthStateScalarWhereWithAggregatesInput | InstagramOAuthStateScalarWhereWithAggregatesInput[]
    OR?: InstagramOAuthStateScalarWhereWithAggregatesInput[]
    NOT?: InstagramOAuthStateScalarWhereWithAggregatesInput | InstagramOAuthStateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"InstagramOAuthState"> | string
    userId?: StringWithAggregatesFilter<"InstagramOAuthState"> | string
    stateHash?: StringWithAggregatesFilter<"InstagramOAuthState"> | string
    returnRoute?: StringWithAggregatesFilter<"InstagramOAuthState"> | string
    accountId?: StringNullableWithAggregatesFilter<"InstagramOAuthState"> | string | null
    expiresAt?: DateTimeWithAggregatesFilter<"InstagramOAuthState"> | Date | string
    consumedAt?: DateTimeNullableWithAggregatesFilter<"InstagramOAuthState"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InstagramOAuthState"> | Date | string
  }

  export type InstagramAccountWhereInput = {
    AND?: InstagramAccountWhereInput | InstagramAccountWhereInput[]
    OR?: InstagramAccountWhereInput[]
    NOT?: InstagramAccountWhereInput | InstagramAccountWhereInput[]
    id?: StringFilter<"InstagramAccount"> | string
    userId?: StringFilter<"InstagramAccount"> | string
    instagramUserId?: StringFilter<"InstagramAccount"> | string
    instagramWebhookUserId?: StringNullableFilter<"InstagramAccount"> | string | null
    username?: StringFilter<"InstagramAccount"> | string
    tokenCiphertext?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenIv?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenAuthTag?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenKeyVersion?: IntNullableFilter<"InstagramAccount"> | number | null
    tokenExpiresAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    tokenScopes?: StringNullableListFilter<"InstagramAccount">
    connectionStatus?: EnumInstagramConnectionStatusFilter<"InstagramAccount"> | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFilter<"InstagramAccount"> | Date | string
    lastValidatedAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    disconnectedAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    createdAt?: DateTimeFilter<"InstagramAccount"> | Date | string
    updatedAt?: DateTimeFilter<"InstagramAccount"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    automationRules?: AutomationRuleListRelationFilter
    defaultReplyConfig?: XOR<DefaultReplyConfigNullableScalarRelationFilter, DefaultReplyConfigWhereInput> | null
    defaultReplyStates?: DefaultReplyRecipientStateListRelationFilter
    webhookEvents?: WebhookEventListRelationFilter
    executionLogs?: ExecutionLogListRelationFilter
  }

  export type InstagramAccountOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    instagramUserId?: SortOrder
    instagramWebhookUserId?: SortOrderInput | SortOrder
    username?: SortOrder
    tokenCiphertext?: SortOrderInput | SortOrder
    tokenIv?: SortOrderInput | SortOrder
    tokenAuthTag?: SortOrderInput | SortOrder
    tokenKeyVersion?: SortOrderInput | SortOrder
    tokenExpiresAt?: SortOrderInput | SortOrder
    tokenScopes?: SortOrder
    connectionStatus?: SortOrder
    connectedAt?: SortOrder
    lastValidatedAt?: SortOrderInput | SortOrder
    disconnectedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    automationRules?: AutomationRuleOrderByRelationAggregateInput
    defaultReplyConfig?: DefaultReplyConfigOrderByWithRelationInput
    defaultReplyStates?: DefaultReplyRecipientStateOrderByRelationAggregateInput
    webhookEvents?: WebhookEventOrderByRelationAggregateInput
    executionLogs?: ExecutionLogOrderByRelationAggregateInput
  }

  export type InstagramAccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    instagramUserId?: string
    instagramWebhookUserId?: string
    AND?: InstagramAccountWhereInput | InstagramAccountWhereInput[]
    OR?: InstagramAccountWhereInput[]
    NOT?: InstagramAccountWhereInput | InstagramAccountWhereInput[]
    userId?: StringFilter<"InstagramAccount"> | string
    username?: StringFilter<"InstagramAccount"> | string
    tokenCiphertext?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenIv?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenAuthTag?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenKeyVersion?: IntNullableFilter<"InstagramAccount"> | number | null
    tokenExpiresAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    tokenScopes?: StringNullableListFilter<"InstagramAccount">
    connectionStatus?: EnumInstagramConnectionStatusFilter<"InstagramAccount"> | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFilter<"InstagramAccount"> | Date | string
    lastValidatedAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    disconnectedAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    createdAt?: DateTimeFilter<"InstagramAccount"> | Date | string
    updatedAt?: DateTimeFilter<"InstagramAccount"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    automationRules?: AutomationRuleListRelationFilter
    defaultReplyConfig?: XOR<DefaultReplyConfigNullableScalarRelationFilter, DefaultReplyConfigWhereInput> | null
    defaultReplyStates?: DefaultReplyRecipientStateListRelationFilter
    webhookEvents?: WebhookEventListRelationFilter
    executionLogs?: ExecutionLogListRelationFilter
  }, "id" | "instagramUserId" | "instagramWebhookUserId">

  export type InstagramAccountOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    instagramUserId?: SortOrder
    instagramWebhookUserId?: SortOrderInput | SortOrder
    username?: SortOrder
    tokenCiphertext?: SortOrderInput | SortOrder
    tokenIv?: SortOrderInput | SortOrder
    tokenAuthTag?: SortOrderInput | SortOrder
    tokenKeyVersion?: SortOrderInput | SortOrder
    tokenExpiresAt?: SortOrderInput | SortOrder
    tokenScopes?: SortOrder
    connectionStatus?: SortOrder
    connectedAt?: SortOrder
    lastValidatedAt?: SortOrderInput | SortOrder
    disconnectedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InstagramAccountCountOrderByAggregateInput
    _avg?: InstagramAccountAvgOrderByAggregateInput
    _max?: InstagramAccountMaxOrderByAggregateInput
    _min?: InstagramAccountMinOrderByAggregateInput
    _sum?: InstagramAccountSumOrderByAggregateInput
  }

  export type InstagramAccountScalarWhereWithAggregatesInput = {
    AND?: InstagramAccountScalarWhereWithAggregatesInput | InstagramAccountScalarWhereWithAggregatesInput[]
    OR?: InstagramAccountScalarWhereWithAggregatesInput[]
    NOT?: InstagramAccountScalarWhereWithAggregatesInput | InstagramAccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"InstagramAccount"> | string
    userId?: StringWithAggregatesFilter<"InstagramAccount"> | string
    instagramUserId?: StringWithAggregatesFilter<"InstagramAccount"> | string
    instagramWebhookUserId?: StringNullableWithAggregatesFilter<"InstagramAccount"> | string | null
    username?: StringWithAggregatesFilter<"InstagramAccount"> | string
    tokenCiphertext?: StringNullableWithAggregatesFilter<"InstagramAccount"> | string | null
    tokenIv?: StringNullableWithAggregatesFilter<"InstagramAccount"> | string | null
    tokenAuthTag?: StringNullableWithAggregatesFilter<"InstagramAccount"> | string | null
    tokenKeyVersion?: IntNullableWithAggregatesFilter<"InstagramAccount"> | number | null
    tokenExpiresAt?: DateTimeNullableWithAggregatesFilter<"InstagramAccount"> | Date | string | null
    tokenScopes?: StringNullableListFilter<"InstagramAccount">
    connectionStatus?: EnumInstagramConnectionStatusWithAggregatesFilter<"InstagramAccount"> | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeWithAggregatesFilter<"InstagramAccount"> | Date | string
    lastValidatedAt?: DateTimeNullableWithAggregatesFilter<"InstagramAccount"> | Date | string | null
    disconnectedAt?: DateTimeNullableWithAggregatesFilter<"InstagramAccount"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InstagramAccount"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"InstagramAccount"> | Date | string
  }

  export type AutomationRuleWhereInput = {
    AND?: AutomationRuleWhereInput | AutomationRuleWhereInput[]
    OR?: AutomationRuleWhereInput[]
    NOT?: AutomationRuleWhereInput | AutomationRuleWhereInput[]
    id?: StringFilter<"AutomationRule"> | string
    instagramAccountId?: StringFilter<"AutomationRule"> | string
    triggerType?: EnumRuleTriggerTypeFilter<"AutomationRule"> | $Enums.RuleTriggerType
    postId?: StringNullableFilter<"AutomationRule"> | string | null
    keyword?: StringNullableFilter<"AutomationRule"> | string | null
    keywordNormalized?: StringNullableFilter<"AutomationRule"> | string | null
    replyMessage?: StringFilter<"AutomationRule"> | string
    linkUrl?: StringNullableFilter<"AutomationRule"> | string | null
    status?: EnumRuleStatusFilter<"AutomationRule"> | $Enums.RuleStatus
    createdAt?: DateTimeFilter<"AutomationRule"> | Date | string
    updatedAt?: DateTimeFilter<"AutomationRule"> | Date | string
    instagramAccount?: XOR<InstagramAccountScalarRelationFilter, InstagramAccountWhereInput>
    executionLogs?: ExecutionLogListRelationFilter
  }

  export type AutomationRuleOrderByWithRelationInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    triggerType?: SortOrder
    postId?: SortOrderInput | SortOrder
    keyword?: SortOrderInput | SortOrder
    keywordNormalized?: SortOrderInput | SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    instagramAccount?: InstagramAccountOrderByWithRelationInput
    executionLogs?: ExecutionLogOrderByRelationAggregateInput
  }

  export type AutomationRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AutomationRuleWhereInput | AutomationRuleWhereInput[]
    OR?: AutomationRuleWhereInput[]
    NOT?: AutomationRuleWhereInput | AutomationRuleWhereInput[]
    instagramAccountId?: StringFilter<"AutomationRule"> | string
    triggerType?: EnumRuleTriggerTypeFilter<"AutomationRule"> | $Enums.RuleTriggerType
    postId?: StringNullableFilter<"AutomationRule"> | string | null
    keyword?: StringNullableFilter<"AutomationRule"> | string | null
    keywordNormalized?: StringNullableFilter<"AutomationRule"> | string | null
    replyMessage?: StringFilter<"AutomationRule"> | string
    linkUrl?: StringNullableFilter<"AutomationRule"> | string | null
    status?: EnumRuleStatusFilter<"AutomationRule"> | $Enums.RuleStatus
    createdAt?: DateTimeFilter<"AutomationRule"> | Date | string
    updatedAt?: DateTimeFilter<"AutomationRule"> | Date | string
    instagramAccount?: XOR<InstagramAccountScalarRelationFilter, InstagramAccountWhereInput>
    executionLogs?: ExecutionLogListRelationFilter
  }, "id">

  export type AutomationRuleOrderByWithAggregationInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    triggerType?: SortOrder
    postId?: SortOrderInput | SortOrder
    keyword?: SortOrderInput | SortOrder
    keywordNormalized?: SortOrderInput | SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AutomationRuleCountOrderByAggregateInput
    _max?: AutomationRuleMaxOrderByAggregateInput
    _min?: AutomationRuleMinOrderByAggregateInput
  }

  export type AutomationRuleScalarWhereWithAggregatesInput = {
    AND?: AutomationRuleScalarWhereWithAggregatesInput | AutomationRuleScalarWhereWithAggregatesInput[]
    OR?: AutomationRuleScalarWhereWithAggregatesInput[]
    NOT?: AutomationRuleScalarWhereWithAggregatesInput | AutomationRuleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AutomationRule"> | string
    instagramAccountId?: StringWithAggregatesFilter<"AutomationRule"> | string
    triggerType?: EnumRuleTriggerTypeWithAggregatesFilter<"AutomationRule"> | $Enums.RuleTriggerType
    postId?: StringNullableWithAggregatesFilter<"AutomationRule"> | string | null
    keyword?: StringNullableWithAggregatesFilter<"AutomationRule"> | string | null
    keywordNormalized?: StringNullableWithAggregatesFilter<"AutomationRule"> | string | null
    replyMessage?: StringWithAggregatesFilter<"AutomationRule"> | string
    linkUrl?: StringNullableWithAggregatesFilter<"AutomationRule"> | string | null
    status?: EnumRuleStatusWithAggregatesFilter<"AutomationRule"> | $Enums.RuleStatus
    createdAt?: DateTimeWithAggregatesFilter<"AutomationRule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"AutomationRule"> | Date | string
  }

  export type DefaultReplyConfigWhereInput = {
    AND?: DefaultReplyConfigWhereInput | DefaultReplyConfigWhereInput[]
    OR?: DefaultReplyConfigWhereInput[]
    NOT?: DefaultReplyConfigWhereInput | DefaultReplyConfigWhereInput[]
    id?: StringFilter<"DefaultReplyConfig"> | string
    instagramAccountId?: StringFilter<"DefaultReplyConfig"> | string
    enabled?: BoolFilter<"DefaultReplyConfig"> | boolean
    replyMessage?: StringFilter<"DefaultReplyConfig"> | string
    linkUrl?: StringNullableFilter<"DefaultReplyConfig"> | string | null
    cooldownSeconds?: IntFilter<"DefaultReplyConfig"> | number
    createdAt?: DateTimeFilter<"DefaultReplyConfig"> | Date | string
    updatedAt?: DateTimeFilter<"DefaultReplyConfig"> | Date | string
    instagramAccount?: XOR<InstagramAccountScalarRelationFilter, InstagramAccountWhereInput>
    executionLogs?: ExecutionLogListRelationFilter
  }

  export type DefaultReplyConfigOrderByWithRelationInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    enabled?: SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrderInput | SortOrder
    cooldownSeconds?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    instagramAccount?: InstagramAccountOrderByWithRelationInput
    executionLogs?: ExecutionLogOrderByRelationAggregateInput
  }

  export type DefaultReplyConfigWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    instagramAccountId?: string
    AND?: DefaultReplyConfigWhereInput | DefaultReplyConfigWhereInput[]
    OR?: DefaultReplyConfigWhereInput[]
    NOT?: DefaultReplyConfigWhereInput | DefaultReplyConfigWhereInput[]
    enabled?: BoolFilter<"DefaultReplyConfig"> | boolean
    replyMessage?: StringFilter<"DefaultReplyConfig"> | string
    linkUrl?: StringNullableFilter<"DefaultReplyConfig"> | string | null
    cooldownSeconds?: IntFilter<"DefaultReplyConfig"> | number
    createdAt?: DateTimeFilter<"DefaultReplyConfig"> | Date | string
    updatedAt?: DateTimeFilter<"DefaultReplyConfig"> | Date | string
    instagramAccount?: XOR<InstagramAccountScalarRelationFilter, InstagramAccountWhereInput>
    executionLogs?: ExecutionLogListRelationFilter
  }, "id" | "instagramAccountId">

  export type DefaultReplyConfigOrderByWithAggregationInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    enabled?: SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrderInput | SortOrder
    cooldownSeconds?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DefaultReplyConfigCountOrderByAggregateInput
    _avg?: DefaultReplyConfigAvgOrderByAggregateInput
    _max?: DefaultReplyConfigMaxOrderByAggregateInput
    _min?: DefaultReplyConfigMinOrderByAggregateInput
    _sum?: DefaultReplyConfigSumOrderByAggregateInput
  }

  export type DefaultReplyConfigScalarWhereWithAggregatesInput = {
    AND?: DefaultReplyConfigScalarWhereWithAggregatesInput | DefaultReplyConfigScalarWhereWithAggregatesInput[]
    OR?: DefaultReplyConfigScalarWhereWithAggregatesInput[]
    NOT?: DefaultReplyConfigScalarWhereWithAggregatesInput | DefaultReplyConfigScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DefaultReplyConfig"> | string
    instagramAccountId?: StringWithAggregatesFilter<"DefaultReplyConfig"> | string
    enabled?: BoolWithAggregatesFilter<"DefaultReplyConfig"> | boolean
    replyMessage?: StringWithAggregatesFilter<"DefaultReplyConfig"> | string
    linkUrl?: StringNullableWithAggregatesFilter<"DefaultReplyConfig"> | string | null
    cooldownSeconds?: IntWithAggregatesFilter<"DefaultReplyConfig"> | number
    createdAt?: DateTimeWithAggregatesFilter<"DefaultReplyConfig"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DefaultReplyConfig"> | Date | string
  }

  export type DefaultReplyRecipientStateWhereInput = {
    AND?: DefaultReplyRecipientStateWhereInput | DefaultReplyRecipientStateWhereInput[]
    OR?: DefaultReplyRecipientStateWhereInput[]
    NOT?: DefaultReplyRecipientStateWhereInput | DefaultReplyRecipientStateWhereInput[]
    id?: StringFilter<"DefaultReplyRecipientState"> | string
    instagramAccountId?: StringFilter<"DefaultReplyRecipientState"> | string
    externalRecipientId?: StringFilter<"DefaultReplyRecipientState"> | string
    blockedUntil?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    lastAttemptAt?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    lastSentAt?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    createdAt?: DateTimeFilter<"DefaultReplyRecipientState"> | Date | string
    updatedAt?: DateTimeFilter<"DefaultReplyRecipientState"> | Date | string
    instagramAccount?: XOR<InstagramAccountScalarRelationFilter, InstagramAccountWhereInput>
  }

  export type DefaultReplyRecipientStateOrderByWithRelationInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    externalRecipientId?: SortOrder
    blockedUntil?: SortOrderInput | SortOrder
    lastAttemptAt?: SortOrderInput | SortOrder
    lastSentAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    instagramAccount?: InstagramAccountOrderByWithRelationInput
  }

  export type DefaultReplyRecipientStateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    instagramAccountId_externalRecipientId?: DefaultReplyRecipientStateInstagramAccountIdExternalRecipientIdCompoundUniqueInput
    AND?: DefaultReplyRecipientStateWhereInput | DefaultReplyRecipientStateWhereInput[]
    OR?: DefaultReplyRecipientStateWhereInput[]
    NOT?: DefaultReplyRecipientStateWhereInput | DefaultReplyRecipientStateWhereInput[]
    instagramAccountId?: StringFilter<"DefaultReplyRecipientState"> | string
    externalRecipientId?: StringFilter<"DefaultReplyRecipientState"> | string
    blockedUntil?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    lastAttemptAt?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    lastSentAt?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    createdAt?: DateTimeFilter<"DefaultReplyRecipientState"> | Date | string
    updatedAt?: DateTimeFilter<"DefaultReplyRecipientState"> | Date | string
    instagramAccount?: XOR<InstagramAccountScalarRelationFilter, InstagramAccountWhereInput>
  }, "id" | "instagramAccountId_externalRecipientId">

  export type DefaultReplyRecipientStateOrderByWithAggregationInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    externalRecipientId?: SortOrder
    blockedUntil?: SortOrderInput | SortOrder
    lastAttemptAt?: SortOrderInput | SortOrder
    lastSentAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DefaultReplyRecipientStateCountOrderByAggregateInput
    _max?: DefaultReplyRecipientStateMaxOrderByAggregateInput
    _min?: DefaultReplyRecipientStateMinOrderByAggregateInput
  }

  export type DefaultReplyRecipientStateScalarWhereWithAggregatesInput = {
    AND?: DefaultReplyRecipientStateScalarWhereWithAggregatesInput | DefaultReplyRecipientStateScalarWhereWithAggregatesInput[]
    OR?: DefaultReplyRecipientStateScalarWhereWithAggregatesInput[]
    NOT?: DefaultReplyRecipientStateScalarWhereWithAggregatesInput | DefaultReplyRecipientStateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DefaultReplyRecipientState"> | string
    instagramAccountId?: StringWithAggregatesFilter<"DefaultReplyRecipientState"> | string
    externalRecipientId?: StringWithAggregatesFilter<"DefaultReplyRecipientState"> | string
    blockedUntil?: DateTimeNullableWithAggregatesFilter<"DefaultReplyRecipientState"> | Date | string | null
    lastAttemptAt?: DateTimeNullableWithAggregatesFilter<"DefaultReplyRecipientState"> | Date | string | null
    lastSentAt?: DateTimeNullableWithAggregatesFilter<"DefaultReplyRecipientState"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"DefaultReplyRecipientState"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DefaultReplyRecipientState"> | Date | string
  }

  export type WebhookEventWhereInput = {
    AND?: WebhookEventWhereInput | WebhookEventWhereInput[]
    OR?: WebhookEventWhereInput[]
    NOT?: WebhookEventWhereInput | WebhookEventWhereInput[]
    id?: StringFilter<"WebhookEvent"> | string
    instagramAccountId?: StringNullableFilter<"WebhookEvent"> | string | null
    eventType?: EnumWebhookEventTypeFilter<"WebhookEvent"> | $Enums.WebhookEventType
    externalAccountId?: StringFilter<"WebhookEvent"> | string
    externalEventId?: StringFilter<"WebhookEvent"> | string
    payloadVersion?: IntFilter<"WebhookEvent"> | number
    normalizedPayload?: JsonFilter<"WebhookEvent">
    status?: EnumWebhookEventStatusFilter<"WebhookEvent"> | $Enums.WebhookEventStatus
    deliveryCount?: IntFilter<"WebhookEvent"> | number
    attemptCount?: IntFilter<"WebhookEvent"> | number
    receivedAt?: DateTimeFilter<"WebhookEvent"> | Date | string
    lastReceivedAt?: DateTimeFilter<"WebhookEvent"> | Date | string
    processingStartedAt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    processedAt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    lastErrorCode?: StringNullableFilter<"WebhookEvent"> | string | null
    lastErrorMessage?: StringNullableFilter<"WebhookEvent"> | string | null
    instagramAccount?: XOR<InstagramAccountNullableScalarRelationFilter, InstagramAccountWhereInput> | null
    executionLog?: XOR<ExecutionLogNullableScalarRelationFilter, ExecutionLogWhereInput> | null
  }

  export type WebhookEventOrderByWithRelationInput = {
    id?: SortOrder
    instagramAccountId?: SortOrderInput | SortOrder
    eventType?: SortOrder
    externalAccountId?: SortOrder
    externalEventId?: SortOrder
    payloadVersion?: SortOrder
    normalizedPayload?: SortOrder
    status?: SortOrder
    deliveryCount?: SortOrder
    attemptCount?: SortOrder
    receivedAt?: SortOrder
    lastReceivedAt?: SortOrder
    processingStartedAt?: SortOrderInput | SortOrder
    processedAt?: SortOrderInput | SortOrder
    lastErrorCode?: SortOrderInput | SortOrder
    lastErrorMessage?: SortOrderInput | SortOrder
    instagramAccount?: InstagramAccountOrderByWithRelationInput
    executionLog?: ExecutionLogOrderByWithRelationInput
  }

  export type WebhookEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    eventType_externalAccountId_externalEventId?: WebhookEventEventTypeExternalAccountIdExternalEventIdCompoundUniqueInput
    AND?: WebhookEventWhereInput | WebhookEventWhereInput[]
    OR?: WebhookEventWhereInput[]
    NOT?: WebhookEventWhereInput | WebhookEventWhereInput[]
    instagramAccountId?: StringNullableFilter<"WebhookEvent"> | string | null
    eventType?: EnumWebhookEventTypeFilter<"WebhookEvent"> | $Enums.WebhookEventType
    externalAccountId?: StringFilter<"WebhookEvent"> | string
    externalEventId?: StringFilter<"WebhookEvent"> | string
    payloadVersion?: IntFilter<"WebhookEvent"> | number
    normalizedPayload?: JsonFilter<"WebhookEvent">
    status?: EnumWebhookEventStatusFilter<"WebhookEvent"> | $Enums.WebhookEventStatus
    deliveryCount?: IntFilter<"WebhookEvent"> | number
    attemptCount?: IntFilter<"WebhookEvent"> | number
    receivedAt?: DateTimeFilter<"WebhookEvent"> | Date | string
    lastReceivedAt?: DateTimeFilter<"WebhookEvent"> | Date | string
    processingStartedAt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    processedAt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    lastErrorCode?: StringNullableFilter<"WebhookEvent"> | string | null
    lastErrorMessage?: StringNullableFilter<"WebhookEvent"> | string | null
    instagramAccount?: XOR<InstagramAccountNullableScalarRelationFilter, InstagramAccountWhereInput> | null
    executionLog?: XOR<ExecutionLogNullableScalarRelationFilter, ExecutionLogWhereInput> | null
  }, "id" | "eventType_externalAccountId_externalEventId">

  export type WebhookEventOrderByWithAggregationInput = {
    id?: SortOrder
    instagramAccountId?: SortOrderInput | SortOrder
    eventType?: SortOrder
    externalAccountId?: SortOrder
    externalEventId?: SortOrder
    payloadVersion?: SortOrder
    normalizedPayload?: SortOrder
    status?: SortOrder
    deliveryCount?: SortOrder
    attemptCount?: SortOrder
    receivedAt?: SortOrder
    lastReceivedAt?: SortOrder
    processingStartedAt?: SortOrderInput | SortOrder
    processedAt?: SortOrderInput | SortOrder
    lastErrorCode?: SortOrderInput | SortOrder
    lastErrorMessage?: SortOrderInput | SortOrder
    _count?: WebhookEventCountOrderByAggregateInput
    _avg?: WebhookEventAvgOrderByAggregateInput
    _max?: WebhookEventMaxOrderByAggregateInput
    _min?: WebhookEventMinOrderByAggregateInput
    _sum?: WebhookEventSumOrderByAggregateInput
  }

  export type WebhookEventScalarWhereWithAggregatesInput = {
    AND?: WebhookEventScalarWhereWithAggregatesInput | WebhookEventScalarWhereWithAggregatesInput[]
    OR?: WebhookEventScalarWhereWithAggregatesInput[]
    NOT?: WebhookEventScalarWhereWithAggregatesInput | WebhookEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WebhookEvent"> | string
    instagramAccountId?: StringNullableWithAggregatesFilter<"WebhookEvent"> | string | null
    eventType?: EnumWebhookEventTypeWithAggregatesFilter<"WebhookEvent"> | $Enums.WebhookEventType
    externalAccountId?: StringWithAggregatesFilter<"WebhookEvent"> | string
    externalEventId?: StringWithAggregatesFilter<"WebhookEvent"> | string
    payloadVersion?: IntWithAggregatesFilter<"WebhookEvent"> | number
    normalizedPayload?: JsonWithAggregatesFilter<"WebhookEvent">
    status?: EnumWebhookEventStatusWithAggregatesFilter<"WebhookEvent"> | $Enums.WebhookEventStatus
    deliveryCount?: IntWithAggregatesFilter<"WebhookEvent"> | number
    attemptCount?: IntWithAggregatesFilter<"WebhookEvent"> | number
    receivedAt?: DateTimeWithAggregatesFilter<"WebhookEvent"> | Date | string
    lastReceivedAt?: DateTimeWithAggregatesFilter<"WebhookEvent"> | Date | string
    processingStartedAt?: DateTimeNullableWithAggregatesFilter<"WebhookEvent"> | Date | string | null
    processedAt?: DateTimeNullableWithAggregatesFilter<"WebhookEvent"> | Date | string | null
    lastErrorCode?: StringNullableWithAggregatesFilter<"WebhookEvent"> | string | null
    lastErrorMessage?: StringNullableWithAggregatesFilter<"WebhookEvent"> | string | null
  }

  export type ExecutionLogWhereInput = {
    AND?: ExecutionLogWhereInput | ExecutionLogWhereInput[]
    OR?: ExecutionLogWhereInput[]
    NOT?: ExecutionLogWhereInput | ExecutionLogWhereInput[]
    id?: StringFilter<"ExecutionLog"> | string
    webhookEventId?: StringFilter<"ExecutionLog"> | string
    instagramAccountId?: StringFilter<"ExecutionLog"> | string
    automationRuleId?: StringNullableFilter<"ExecutionLog"> | string | null
    defaultReplyConfigId?: StringNullableFilter<"ExecutionLog"> | string | null
    externalRecipientId?: StringFilter<"ExecutionLog"> | string
    status?: EnumExecutionStatusFilter<"ExecutionLog"> | $Enums.ExecutionStatus
    metaMessageId?: StringNullableFilter<"ExecutionLog"> | string | null
    attemptCount?: IntFilter<"ExecutionLog"> | number
    errorCode?: StringNullableFilter<"ExecutionLog"> | string | null
    errorMessage?: StringNullableFilter<"ExecutionLog"> | string | null
    startedAt?: DateTimeFilter<"ExecutionLog"> | Date | string
    completedAt?: DateTimeNullableFilter<"ExecutionLog"> | Date | string | null
    durationMs?: IntNullableFilter<"ExecutionLog"> | number | null
    webhookEvent?: XOR<WebhookEventScalarRelationFilter, WebhookEventWhereInput>
    instagramAccount?: XOR<InstagramAccountScalarRelationFilter, InstagramAccountWhereInput>
    automationRule?: XOR<AutomationRuleNullableScalarRelationFilter, AutomationRuleWhereInput> | null
    defaultReplyConfig?: XOR<DefaultReplyConfigNullableScalarRelationFilter, DefaultReplyConfigWhereInput> | null
  }

  export type ExecutionLogOrderByWithRelationInput = {
    id?: SortOrder
    webhookEventId?: SortOrder
    instagramAccountId?: SortOrder
    automationRuleId?: SortOrderInput | SortOrder
    defaultReplyConfigId?: SortOrderInput | SortOrder
    externalRecipientId?: SortOrder
    status?: SortOrder
    metaMessageId?: SortOrderInput | SortOrder
    attemptCount?: SortOrder
    errorCode?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    durationMs?: SortOrderInput | SortOrder
    webhookEvent?: WebhookEventOrderByWithRelationInput
    instagramAccount?: InstagramAccountOrderByWithRelationInput
    automationRule?: AutomationRuleOrderByWithRelationInput
    defaultReplyConfig?: DefaultReplyConfigOrderByWithRelationInput
  }

  export type ExecutionLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    webhookEventId?: string
    AND?: ExecutionLogWhereInput | ExecutionLogWhereInput[]
    OR?: ExecutionLogWhereInput[]
    NOT?: ExecutionLogWhereInput | ExecutionLogWhereInput[]
    instagramAccountId?: StringFilter<"ExecutionLog"> | string
    automationRuleId?: StringNullableFilter<"ExecutionLog"> | string | null
    defaultReplyConfigId?: StringNullableFilter<"ExecutionLog"> | string | null
    externalRecipientId?: StringFilter<"ExecutionLog"> | string
    status?: EnumExecutionStatusFilter<"ExecutionLog"> | $Enums.ExecutionStatus
    metaMessageId?: StringNullableFilter<"ExecutionLog"> | string | null
    attemptCount?: IntFilter<"ExecutionLog"> | number
    errorCode?: StringNullableFilter<"ExecutionLog"> | string | null
    errorMessage?: StringNullableFilter<"ExecutionLog"> | string | null
    startedAt?: DateTimeFilter<"ExecutionLog"> | Date | string
    completedAt?: DateTimeNullableFilter<"ExecutionLog"> | Date | string | null
    durationMs?: IntNullableFilter<"ExecutionLog"> | number | null
    webhookEvent?: XOR<WebhookEventScalarRelationFilter, WebhookEventWhereInput>
    instagramAccount?: XOR<InstagramAccountScalarRelationFilter, InstagramAccountWhereInput>
    automationRule?: XOR<AutomationRuleNullableScalarRelationFilter, AutomationRuleWhereInput> | null
    defaultReplyConfig?: XOR<DefaultReplyConfigNullableScalarRelationFilter, DefaultReplyConfigWhereInput> | null
  }, "id" | "webhookEventId">

  export type ExecutionLogOrderByWithAggregationInput = {
    id?: SortOrder
    webhookEventId?: SortOrder
    instagramAccountId?: SortOrder
    automationRuleId?: SortOrderInput | SortOrder
    defaultReplyConfigId?: SortOrderInput | SortOrder
    externalRecipientId?: SortOrder
    status?: SortOrder
    metaMessageId?: SortOrderInput | SortOrder
    attemptCount?: SortOrder
    errorCode?: SortOrderInput | SortOrder
    errorMessage?: SortOrderInput | SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrderInput | SortOrder
    durationMs?: SortOrderInput | SortOrder
    _count?: ExecutionLogCountOrderByAggregateInput
    _avg?: ExecutionLogAvgOrderByAggregateInput
    _max?: ExecutionLogMaxOrderByAggregateInput
    _min?: ExecutionLogMinOrderByAggregateInput
    _sum?: ExecutionLogSumOrderByAggregateInput
  }

  export type ExecutionLogScalarWhereWithAggregatesInput = {
    AND?: ExecutionLogScalarWhereWithAggregatesInput | ExecutionLogScalarWhereWithAggregatesInput[]
    OR?: ExecutionLogScalarWhereWithAggregatesInput[]
    NOT?: ExecutionLogScalarWhereWithAggregatesInput | ExecutionLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExecutionLog"> | string
    webhookEventId?: StringWithAggregatesFilter<"ExecutionLog"> | string
    instagramAccountId?: StringWithAggregatesFilter<"ExecutionLog"> | string
    automationRuleId?: StringNullableWithAggregatesFilter<"ExecutionLog"> | string | null
    defaultReplyConfigId?: StringNullableWithAggregatesFilter<"ExecutionLog"> | string | null
    externalRecipientId?: StringWithAggregatesFilter<"ExecutionLog"> | string
    status?: EnumExecutionStatusWithAggregatesFilter<"ExecutionLog"> | $Enums.ExecutionStatus
    metaMessageId?: StringNullableWithAggregatesFilter<"ExecutionLog"> | string | null
    attemptCount?: IntWithAggregatesFilter<"ExecutionLog"> | number
    errorCode?: StringNullableWithAggregatesFilter<"ExecutionLog"> | string | null
    errorMessage?: StringNullableWithAggregatesFilter<"ExecutionLog"> | string | null
    startedAt?: DateTimeWithAggregatesFilter<"ExecutionLog"> | Date | string
    completedAt?: DateTimeNullableWithAggregatesFilter<"ExecutionLog"> | Date | string | null
    durationMs?: IntNullableWithAggregatesFilter<"ExecutionLog"> | number | null
  }

  export type UserCreateInput = {
    id?: string
    clerkUserId: string
    primaryEmail?: string | null
    displayName?: string | null
    avatarUrl?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccounts?: InstagramAccountCreateNestedManyWithoutUserInput
    instagramOAuthStates?: InstagramOAuthStateCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    clerkUserId: string
    primaryEmail?: string | null
    displayName?: string | null
    avatarUrl?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccounts?: InstagramAccountUncheckedCreateNestedManyWithoutUserInput
    instagramOAuthStates?: InstagramOAuthStateUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkUserId?: StringFieldUpdateOperationsInput | string
    primaryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccounts?: InstagramAccountUpdateManyWithoutUserNestedInput
    instagramOAuthStates?: InstagramOAuthStateUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkUserId?: StringFieldUpdateOperationsInput | string
    primaryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccounts?: InstagramAccountUncheckedUpdateManyWithoutUserNestedInput
    instagramOAuthStates?: InstagramOAuthStateUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    clerkUserId: string
    primaryEmail?: string | null
    displayName?: string | null
    avatarUrl?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkUserId?: StringFieldUpdateOperationsInput | string
    primaryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkUserId?: StringFieldUpdateOperationsInput | string
    primaryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramOAuthStateCreateInput = {
    id?: string
    stateHash: string
    returnRoute: string
    accountId?: string | null
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutInstagramOAuthStatesInput
  }

  export type InstagramOAuthStateUncheckedCreateInput = {
    id?: string
    userId: string
    stateHash: string
    returnRoute: string
    accountId?: string | null
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InstagramOAuthStateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    returnRoute?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutInstagramOAuthStatesNestedInput
  }

  export type InstagramOAuthStateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    returnRoute?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramOAuthStateCreateManyInput = {
    id?: string
    userId: string
    stateHash: string
    returnRoute: string
    accountId?: string | null
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InstagramOAuthStateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    returnRoute?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramOAuthStateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    returnRoute?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramAccountCreateInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutInstagramAccountsInput
    automationRules?: AutomationRuleCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountUncheckedCreateInput = {
    id?: string
    userId: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    automationRules?: AutomationRuleUncheckedCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventUncheckedCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutInstagramAccountsNestedInput
    automationRules?: AutomationRuleUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    automationRules?: AutomationRuleUncheckedUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUncheckedUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountCreateManyInput = {
    id?: string
    userId: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstagramAccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramAccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AutomationRuleCreateInput = {
    id?: string
    triggerType: $Enums.RuleTriggerType
    postId?: string | null
    keyword?: string | null
    keywordNormalized?: string | null
    replyMessage: string
    linkUrl?: string | null
    status?: $Enums.RuleStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccount: InstagramAccountCreateNestedOneWithoutAutomationRulesInput
    executionLogs?: ExecutionLogCreateNestedManyWithoutAutomationRuleInput
  }

  export type AutomationRuleUncheckedCreateInput = {
    id?: string
    instagramAccountId: string
    triggerType: $Enums.RuleTriggerType
    postId?: string | null
    keyword?: string | null
    keywordNormalized?: string | null
    replyMessage: string
    linkUrl?: string | null
    status?: $Enums.RuleStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutAutomationRuleInput
  }

  export type AutomationRuleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutAutomationRulesNestedInput
    executionLogs?: ExecutionLogUpdateManyWithoutAutomationRuleNestedInput
  }

  export type AutomationRuleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutAutomationRuleNestedInput
  }

  export type AutomationRuleCreateManyInput = {
    id?: string
    instagramAccountId: string
    triggerType: $Enums.RuleTriggerType
    postId?: string | null
    keyword?: string | null
    keywordNormalized?: string | null
    replyMessage: string
    linkUrl?: string | null
    status?: $Enums.RuleStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AutomationRuleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AutomationRuleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyConfigCreateInput = {
    id?: string
    enabled?: boolean
    replyMessage: string
    linkUrl?: string | null
    cooldownSeconds?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccount: InstagramAccountCreateNestedOneWithoutDefaultReplyConfigInput
    executionLogs?: ExecutionLogCreateNestedManyWithoutDefaultReplyConfigInput
  }

  export type DefaultReplyConfigUncheckedCreateInput = {
    id?: string
    instagramAccountId: string
    enabled?: boolean
    replyMessage: string
    linkUrl?: string | null
    cooldownSeconds?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutDefaultReplyConfigInput
  }

  export type DefaultReplyConfigUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    cooldownSeconds?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutDefaultReplyConfigNestedInput
    executionLogs?: ExecutionLogUpdateManyWithoutDefaultReplyConfigNestedInput
  }

  export type DefaultReplyConfigUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    cooldownSeconds?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutDefaultReplyConfigNestedInput
  }

  export type DefaultReplyConfigCreateManyInput = {
    id?: string
    instagramAccountId: string
    enabled?: boolean
    replyMessage: string
    linkUrl?: string | null
    cooldownSeconds?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DefaultReplyConfigUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    cooldownSeconds?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyConfigUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    cooldownSeconds?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyRecipientStateCreateInput = {
    id?: string
    externalRecipientId: string
    blockedUntil?: Date | string | null
    lastAttemptAt?: Date | string | null
    lastSentAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccount: InstagramAccountCreateNestedOneWithoutDefaultReplyStatesInput
  }

  export type DefaultReplyRecipientStateUncheckedCreateInput = {
    id?: string
    instagramAccountId: string
    externalRecipientId: string
    blockedUntil?: Date | string | null
    lastAttemptAt?: Date | string | null
    lastSentAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DefaultReplyRecipientStateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    blockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutDefaultReplyStatesNestedInput
  }

  export type DefaultReplyRecipientStateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    blockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyRecipientStateCreateManyInput = {
    id?: string
    instagramAccountId: string
    externalRecipientId: string
    blockedUntil?: Date | string | null
    lastAttemptAt?: Date | string | null
    lastSentAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DefaultReplyRecipientStateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    blockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyRecipientStateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    blockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventCreateInput = {
    id?: string
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion?: number
    normalizedPayload: JsonNullValueInput | InputJsonValue
    status?: $Enums.WebhookEventStatus
    deliveryCount?: number
    attemptCount?: number
    receivedAt?: Date | string
    lastReceivedAt?: Date | string
    processingStartedAt?: Date | string | null
    processedAt?: Date | string | null
    lastErrorCode?: string | null
    lastErrorMessage?: string | null
    instagramAccount?: InstagramAccountCreateNestedOneWithoutWebhookEventsInput
    executionLog?: ExecutionLogCreateNestedOneWithoutWebhookEventInput
  }

  export type WebhookEventUncheckedCreateInput = {
    id?: string
    instagramAccountId?: string | null
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion?: number
    normalizedPayload: JsonNullValueInput | InputJsonValue
    status?: $Enums.WebhookEventStatus
    deliveryCount?: number
    attemptCount?: number
    receivedAt?: Date | string
    lastReceivedAt?: Date | string
    processingStartedAt?: Date | string | null
    processedAt?: Date | string | null
    lastErrorCode?: string | null
    lastErrorMessage?: string | null
    executionLog?: ExecutionLogUncheckedCreateNestedOneWithoutWebhookEventInput
  }

  export type WebhookEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    instagramAccount?: InstagramAccountUpdateOneWithoutWebhookEventsNestedInput
    executionLog?: ExecutionLogUpdateOneWithoutWebhookEventNestedInput
  }

  export type WebhookEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    executionLog?: ExecutionLogUncheckedUpdateOneWithoutWebhookEventNestedInput
  }

  export type WebhookEventCreateManyInput = {
    id?: string
    instagramAccountId?: string | null
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion?: number
    normalizedPayload: JsonNullValueInput | InputJsonValue
    status?: $Enums.WebhookEventStatus
    deliveryCount?: number
    attemptCount?: number
    receivedAt?: Date | string
    lastReceivedAt?: Date | string
    processingStartedAt?: Date | string | null
    processedAt?: Date | string | null
    lastErrorCode?: string | null
    lastErrorMessage?: string | null
  }

  export type WebhookEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WebhookEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ExecutionLogCreateInput = {
    id?: string
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
    webhookEvent: WebhookEventCreateNestedOneWithoutExecutionLogInput
    instagramAccount: InstagramAccountCreateNestedOneWithoutExecutionLogsInput
    automationRule?: AutomationRuleCreateNestedOneWithoutExecutionLogsInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutExecutionLogsInput
  }

  export type ExecutionLogUncheckedCreateInput = {
    id?: string
    webhookEventId: string
    instagramAccountId: string
    automationRuleId?: string | null
    defaultReplyConfigId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type ExecutionLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
    webhookEvent?: WebhookEventUpdateOneRequiredWithoutExecutionLogNestedInput
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutExecutionLogsNestedInput
    automationRule?: AutomationRuleUpdateOneWithoutExecutionLogsNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutExecutionLogsNestedInput
  }

  export type ExecutionLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookEventId?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    automationRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    defaultReplyConfigId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ExecutionLogCreateManyInput = {
    id?: string
    webhookEventId: string
    instagramAccountId: string
    automationRuleId?: string | null
    defaultReplyConfigId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type ExecutionLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ExecutionLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookEventId?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    automationRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    defaultReplyConfigId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type InstagramAccountListRelationFilter = {
    every?: InstagramAccountWhereInput
    some?: InstagramAccountWhereInput
    none?: InstagramAccountWhereInput
  }

  export type InstagramOAuthStateListRelationFilter = {
    every?: InstagramOAuthStateWhereInput
    some?: InstagramOAuthStateWhereInput
    none?: InstagramOAuthStateWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type InstagramAccountOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InstagramOAuthStateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    clerkUserId?: SortOrder
    primaryEmail?: SortOrder
    displayName?: SortOrder
    avatarUrl?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    clerkUserId?: SortOrder
    primaryEmail?: SortOrder
    displayName?: SortOrder
    avatarUrl?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    clerkUserId?: SortOrder
    primaryEmail?: SortOrder
    displayName?: SortOrder
    avatarUrl?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type InstagramOAuthStateCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    stateHash?: SortOrder
    returnRoute?: SortOrder
    accountId?: SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type InstagramOAuthStateMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    stateHash?: SortOrder
    returnRoute?: SortOrder
    accountId?: SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type InstagramOAuthStateMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    stateHash?: SortOrder
    returnRoute?: SortOrder
    accountId?: SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type EnumInstagramConnectionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InstagramConnectionStatus | EnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InstagramConnectionStatus[] | ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InstagramConnectionStatus[] | ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInstagramConnectionStatusFilter<$PrismaModel> | $Enums.InstagramConnectionStatus
  }

  export type AutomationRuleListRelationFilter = {
    every?: AutomationRuleWhereInput
    some?: AutomationRuleWhereInput
    none?: AutomationRuleWhereInput
  }

  export type DefaultReplyConfigNullableScalarRelationFilter = {
    is?: DefaultReplyConfigWhereInput | null
    isNot?: DefaultReplyConfigWhereInput | null
  }

  export type DefaultReplyRecipientStateListRelationFilter = {
    every?: DefaultReplyRecipientStateWhereInput
    some?: DefaultReplyRecipientStateWhereInput
    none?: DefaultReplyRecipientStateWhereInput
  }

  export type WebhookEventListRelationFilter = {
    every?: WebhookEventWhereInput
    some?: WebhookEventWhereInput
    none?: WebhookEventWhereInput
  }

  export type ExecutionLogListRelationFilter = {
    every?: ExecutionLogWhereInput
    some?: ExecutionLogWhereInput
    none?: ExecutionLogWhereInput
  }

  export type AutomationRuleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DefaultReplyRecipientStateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WebhookEventOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExecutionLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InstagramAccountCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    instagramUserId?: SortOrder
    instagramWebhookUserId?: SortOrder
    username?: SortOrder
    tokenCiphertext?: SortOrder
    tokenIv?: SortOrder
    tokenAuthTag?: SortOrder
    tokenKeyVersion?: SortOrder
    tokenExpiresAt?: SortOrder
    tokenScopes?: SortOrder
    connectionStatus?: SortOrder
    connectedAt?: SortOrder
    lastValidatedAt?: SortOrder
    disconnectedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstagramAccountAvgOrderByAggregateInput = {
    tokenKeyVersion?: SortOrder
  }

  export type InstagramAccountMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    instagramUserId?: SortOrder
    instagramWebhookUserId?: SortOrder
    username?: SortOrder
    tokenCiphertext?: SortOrder
    tokenIv?: SortOrder
    tokenAuthTag?: SortOrder
    tokenKeyVersion?: SortOrder
    tokenExpiresAt?: SortOrder
    connectionStatus?: SortOrder
    connectedAt?: SortOrder
    lastValidatedAt?: SortOrder
    disconnectedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstagramAccountMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    instagramUserId?: SortOrder
    instagramWebhookUserId?: SortOrder
    username?: SortOrder
    tokenCiphertext?: SortOrder
    tokenIv?: SortOrder
    tokenAuthTag?: SortOrder
    tokenKeyVersion?: SortOrder
    tokenExpiresAt?: SortOrder
    connectionStatus?: SortOrder
    connectedAt?: SortOrder
    lastValidatedAt?: SortOrder
    disconnectedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InstagramAccountSumOrderByAggregateInput = {
    tokenKeyVersion?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumInstagramConnectionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InstagramConnectionStatus | EnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InstagramConnectionStatus[] | ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InstagramConnectionStatus[] | ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInstagramConnectionStatusWithAggregatesFilter<$PrismaModel> | $Enums.InstagramConnectionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInstagramConnectionStatusFilter<$PrismaModel>
    _max?: NestedEnumInstagramConnectionStatusFilter<$PrismaModel>
  }

  export type EnumRuleTriggerTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.RuleTriggerType | EnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    in?: $Enums.RuleTriggerType[] | ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.RuleTriggerType[] | ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumRuleTriggerTypeFilter<$PrismaModel> | $Enums.RuleTriggerType
  }

  export type EnumRuleStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RuleStatus | EnumRuleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RuleStatus[] | ListEnumRuleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RuleStatus[] | ListEnumRuleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRuleStatusFilter<$PrismaModel> | $Enums.RuleStatus
  }

  export type InstagramAccountScalarRelationFilter = {
    is?: InstagramAccountWhereInput
    isNot?: InstagramAccountWhereInput
  }

  export type AutomationRuleCountOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    triggerType?: SortOrder
    postId?: SortOrder
    keyword?: SortOrder
    keywordNormalized?: SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AutomationRuleMaxOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    triggerType?: SortOrder
    postId?: SortOrder
    keyword?: SortOrder
    keywordNormalized?: SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AutomationRuleMinOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    triggerType?: SortOrder
    postId?: SortOrder
    keyword?: SortOrder
    keywordNormalized?: SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumRuleTriggerTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RuleTriggerType | EnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    in?: $Enums.RuleTriggerType[] | ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.RuleTriggerType[] | ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumRuleTriggerTypeWithAggregatesFilter<$PrismaModel> | $Enums.RuleTriggerType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRuleTriggerTypeFilter<$PrismaModel>
    _max?: NestedEnumRuleTriggerTypeFilter<$PrismaModel>
  }

  export type EnumRuleStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RuleStatus | EnumRuleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RuleStatus[] | ListEnumRuleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RuleStatus[] | ListEnumRuleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRuleStatusWithAggregatesFilter<$PrismaModel> | $Enums.RuleStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRuleStatusFilter<$PrismaModel>
    _max?: NestedEnumRuleStatusFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DefaultReplyConfigCountOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    enabled?: SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrder
    cooldownSeconds?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DefaultReplyConfigAvgOrderByAggregateInput = {
    cooldownSeconds?: SortOrder
  }

  export type DefaultReplyConfigMaxOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    enabled?: SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrder
    cooldownSeconds?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DefaultReplyConfigMinOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    enabled?: SortOrder
    replyMessage?: SortOrder
    linkUrl?: SortOrder
    cooldownSeconds?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DefaultReplyConfigSumOrderByAggregateInput = {
    cooldownSeconds?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DefaultReplyRecipientStateInstagramAccountIdExternalRecipientIdCompoundUniqueInput = {
    instagramAccountId: string
    externalRecipientId: string
  }

  export type DefaultReplyRecipientStateCountOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    externalRecipientId?: SortOrder
    blockedUntil?: SortOrder
    lastAttemptAt?: SortOrder
    lastSentAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DefaultReplyRecipientStateMaxOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    externalRecipientId?: SortOrder
    blockedUntil?: SortOrder
    lastAttemptAt?: SortOrder
    lastSentAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DefaultReplyRecipientStateMinOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    externalRecipientId?: SortOrder
    blockedUntil?: SortOrder
    lastAttemptAt?: SortOrder
    lastSentAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumWebhookEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventType | EnumWebhookEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventType[] | ListEnumWebhookEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventType[] | ListEnumWebhookEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventTypeFilter<$PrismaModel> | $Enums.WebhookEventType
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type EnumWebhookEventStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventStatus | EnumWebhookEventStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventStatusFilter<$PrismaModel> | $Enums.WebhookEventStatus
  }

  export type InstagramAccountNullableScalarRelationFilter = {
    is?: InstagramAccountWhereInput | null
    isNot?: InstagramAccountWhereInput | null
  }

  export type ExecutionLogNullableScalarRelationFilter = {
    is?: ExecutionLogWhereInput | null
    isNot?: ExecutionLogWhereInput | null
  }

  export type WebhookEventEventTypeExternalAccountIdExternalEventIdCompoundUniqueInput = {
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
  }

  export type WebhookEventCountOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    eventType?: SortOrder
    externalAccountId?: SortOrder
    externalEventId?: SortOrder
    payloadVersion?: SortOrder
    normalizedPayload?: SortOrder
    status?: SortOrder
    deliveryCount?: SortOrder
    attemptCount?: SortOrder
    receivedAt?: SortOrder
    lastReceivedAt?: SortOrder
    processingStartedAt?: SortOrder
    processedAt?: SortOrder
    lastErrorCode?: SortOrder
    lastErrorMessage?: SortOrder
  }

  export type WebhookEventAvgOrderByAggregateInput = {
    payloadVersion?: SortOrder
    deliveryCount?: SortOrder
    attemptCount?: SortOrder
  }

  export type WebhookEventMaxOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    eventType?: SortOrder
    externalAccountId?: SortOrder
    externalEventId?: SortOrder
    payloadVersion?: SortOrder
    status?: SortOrder
    deliveryCount?: SortOrder
    attemptCount?: SortOrder
    receivedAt?: SortOrder
    lastReceivedAt?: SortOrder
    processingStartedAt?: SortOrder
    processedAt?: SortOrder
    lastErrorCode?: SortOrder
    lastErrorMessage?: SortOrder
  }

  export type WebhookEventMinOrderByAggregateInput = {
    id?: SortOrder
    instagramAccountId?: SortOrder
    eventType?: SortOrder
    externalAccountId?: SortOrder
    externalEventId?: SortOrder
    payloadVersion?: SortOrder
    status?: SortOrder
    deliveryCount?: SortOrder
    attemptCount?: SortOrder
    receivedAt?: SortOrder
    lastReceivedAt?: SortOrder
    processingStartedAt?: SortOrder
    processedAt?: SortOrder
    lastErrorCode?: SortOrder
    lastErrorMessage?: SortOrder
  }

  export type WebhookEventSumOrderByAggregateInput = {
    payloadVersion?: SortOrder
    deliveryCount?: SortOrder
    attemptCount?: SortOrder
  }

  export type EnumWebhookEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventType | EnumWebhookEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventType[] | ListEnumWebhookEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventType[] | ListEnumWebhookEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.WebhookEventType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWebhookEventTypeFilter<$PrismaModel>
    _max?: NestedEnumWebhookEventTypeFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type EnumWebhookEventStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventStatus | EnumWebhookEventStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventStatusWithAggregatesFilter<$PrismaModel> | $Enums.WebhookEventStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWebhookEventStatusFilter<$PrismaModel>
    _max?: NestedEnumWebhookEventStatusFilter<$PrismaModel>
  }

  export type EnumExecutionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ExecutionStatus | EnumExecutionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ExecutionStatus[] | ListEnumExecutionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ExecutionStatus[] | ListEnumExecutionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumExecutionStatusFilter<$PrismaModel> | $Enums.ExecutionStatus
  }

  export type WebhookEventScalarRelationFilter = {
    is?: WebhookEventWhereInput
    isNot?: WebhookEventWhereInput
  }

  export type AutomationRuleNullableScalarRelationFilter = {
    is?: AutomationRuleWhereInput | null
    isNot?: AutomationRuleWhereInput | null
  }

  export type ExecutionLogCountOrderByAggregateInput = {
    id?: SortOrder
    webhookEventId?: SortOrder
    instagramAccountId?: SortOrder
    automationRuleId?: SortOrder
    defaultReplyConfigId?: SortOrder
    externalRecipientId?: SortOrder
    status?: SortOrder
    metaMessageId?: SortOrder
    attemptCount?: SortOrder
    errorCode?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    durationMs?: SortOrder
  }

  export type ExecutionLogAvgOrderByAggregateInput = {
    attemptCount?: SortOrder
    durationMs?: SortOrder
  }

  export type ExecutionLogMaxOrderByAggregateInput = {
    id?: SortOrder
    webhookEventId?: SortOrder
    instagramAccountId?: SortOrder
    automationRuleId?: SortOrder
    defaultReplyConfigId?: SortOrder
    externalRecipientId?: SortOrder
    status?: SortOrder
    metaMessageId?: SortOrder
    attemptCount?: SortOrder
    errorCode?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    durationMs?: SortOrder
  }

  export type ExecutionLogMinOrderByAggregateInput = {
    id?: SortOrder
    webhookEventId?: SortOrder
    instagramAccountId?: SortOrder
    automationRuleId?: SortOrder
    defaultReplyConfigId?: SortOrder
    externalRecipientId?: SortOrder
    status?: SortOrder
    metaMessageId?: SortOrder
    attemptCount?: SortOrder
    errorCode?: SortOrder
    errorMessage?: SortOrder
    startedAt?: SortOrder
    completedAt?: SortOrder
    durationMs?: SortOrder
  }

  export type ExecutionLogSumOrderByAggregateInput = {
    attemptCount?: SortOrder
    durationMs?: SortOrder
  }

  export type EnumExecutionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ExecutionStatus | EnumExecutionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ExecutionStatus[] | ListEnumExecutionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ExecutionStatus[] | ListEnumExecutionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumExecutionStatusWithAggregatesFilter<$PrismaModel> | $Enums.ExecutionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumExecutionStatusFilter<$PrismaModel>
    _max?: NestedEnumExecutionStatusFilter<$PrismaModel>
  }

  export type InstagramAccountCreateNestedManyWithoutUserInput = {
    create?: XOR<InstagramAccountCreateWithoutUserInput, InstagramAccountUncheckedCreateWithoutUserInput> | InstagramAccountCreateWithoutUserInput[] | InstagramAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutUserInput | InstagramAccountCreateOrConnectWithoutUserInput[]
    createMany?: InstagramAccountCreateManyUserInputEnvelope
    connect?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
  }

  export type InstagramOAuthStateCreateNestedManyWithoutUserInput = {
    create?: XOR<InstagramOAuthStateCreateWithoutUserInput, InstagramOAuthStateUncheckedCreateWithoutUserInput> | InstagramOAuthStateCreateWithoutUserInput[] | InstagramOAuthStateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InstagramOAuthStateCreateOrConnectWithoutUserInput | InstagramOAuthStateCreateOrConnectWithoutUserInput[]
    createMany?: InstagramOAuthStateCreateManyUserInputEnvelope
    connect?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
  }

  export type InstagramAccountUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<InstagramAccountCreateWithoutUserInput, InstagramAccountUncheckedCreateWithoutUserInput> | InstagramAccountCreateWithoutUserInput[] | InstagramAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutUserInput | InstagramAccountCreateOrConnectWithoutUserInput[]
    createMany?: InstagramAccountCreateManyUserInputEnvelope
    connect?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
  }

  export type InstagramOAuthStateUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<InstagramOAuthStateCreateWithoutUserInput, InstagramOAuthStateUncheckedCreateWithoutUserInput> | InstagramOAuthStateCreateWithoutUserInput[] | InstagramOAuthStateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InstagramOAuthStateCreateOrConnectWithoutUserInput | InstagramOAuthStateCreateOrConnectWithoutUserInput[]
    createMany?: InstagramOAuthStateCreateManyUserInputEnvelope
    connect?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type InstagramAccountUpdateManyWithoutUserNestedInput = {
    create?: XOR<InstagramAccountCreateWithoutUserInput, InstagramAccountUncheckedCreateWithoutUserInput> | InstagramAccountCreateWithoutUserInput[] | InstagramAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutUserInput | InstagramAccountCreateOrConnectWithoutUserInput[]
    upsert?: InstagramAccountUpsertWithWhereUniqueWithoutUserInput | InstagramAccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: InstagramAccountCreateManyUserInputEnvelope
    set?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
    disconnect?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
    delete?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
    connect?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
    update?: InstagramAccountUpdateWithWhereUniqueWithoutUserInput | InstagramAccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: InstagramAccountUpdateManyWithWhereWithoutUserInput | InstagramAccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: InstagramAccountScalarWhereInput | InstagramAccountScalarWhereInput[]
  }

  export type InstagramOAuthStateUpdateManyWithoutUserNestedInput = {
    create?: XOR<InstagramOAuthStateCreateWithoutUserInput, InstagramOAuthStateUncheckedCreateWithoutUserInput> | InstagramOAuthStateCreateWithoutUserInput[] | InstagramOAuthStateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InstagramOAuthStateCreateOrConnectWithoutUserInput | InstagramOAuthStateCreateOrConnectWithoutUserInput[]
    upsert?: InstagramOAuthStateUpsertWithWhereUniqueWithoutUserInput | InstagramOAuthStateUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: InstagramOAuthStateCreateManyUserInputEnvelope
    set?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
    disconnect?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
    delete?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
    connect?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
    update?: InstagramOAuthStateUpdateWithWhereUniqueWithoutUserInput | InstagramOAuthStateUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: InstagramOAuthStateUpdateManyWithWhereWithoutUserInput | InstagramOAuthStateUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: InstagramOAuthStateScalarWhereInput | InstagramOAuthStateScalarWhereInput[]
  }

  export type InstagramAccountUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<InstagramAccountCreateWithoutUserInput, InstagramAccountUncheckedCreateWithoutUserInput> | InstagramAccountCreateWithoutUserInput[] | InstagramAccountUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutUserInput | InstagramAccountCreateOrConnectWithoutUserInput[]
    upsert?: InstagramAccountUpsertWithWhereUniqueWithoutUserInput | InstagramAccountUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: InstagramAccountCreateManyUserInputEnvelope
    set?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
    disconnect?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
    delete?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
    connect?: InstagramAccountWhereUniqueInput | InstagramAccountWhereUniqueInput[]
    update?: InstagramAccountUpdateWithWhereUniqueWithoutUserInput | InstagramAccountUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: InstagramAccountUpdateManyWithWhereWithoutUserInput | InstagramAccountUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: InstagramAccountScalarWhereInput | InstagramAccountScalarWhereInput[]
  }

  export type InstagramOAuthStateUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<InstagramOAuthStateCreateWithoutUserInput, InstagramOAuthStateUncheckedCreateWithoutUserInput> | InstagramOAuthStateCreateWithoutUserInput[] | InstagramOAuthStateUncheckedCreateWithoutUserInput[]
    connectOrCreate?: InstagramOAuthStateCreateOrConnectWithoutUserInput | InstagramOAuthStateCreateOrConnectWithoutUserInput[]
    upsert?: InstagramOAuthStateUpsertWithWhereUniqueWithoutUserInput | InstagramOAuthStateUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: InstagramOAuthStateCreateManyUserInputEnvelope
    set?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
    disconnect?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
    delete?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
    connect?: InstagramOAuthStateWhereUniqueInput | InstagramOAuthStateWhereUniqueInput[]
    update?: InstagramOAuthStateUpdateWithWhereUniqueWithoutUserInput | InstagramOAuthStateUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: InstagramOAuthStateUpdateManyWithWhereWithoutUserInput | InstagramOAuthStateUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: InstagramOAuthStateScalarWhereInput | InstagramOAuthStateScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutInstagramOAuthStatesInput = {
    create?: XOR<UserCreateWithoutInstagramOAuthStatesInput, UserUncheckedCreateWithoutInstagramOAuthStatesInput>
    connectOrCreate?: UserCreateOrConnectWithoutInstagramOAuthStatesInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutInstagramOAuthStatesNestedInput = {
    create?: XOR<UserCreateWithoutInstagramOAuthStatesInput, UserUncheckedCreateWithoutInstagramOAuthStatesInput>
    connectOrCreate?: UserCreateOrConnectWithoutInstagramOAuthStatesInput
    upsert?: UserUpsertWithoutInstagramOAuthStatesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutInstagramOAuthStatesInput, UserUpdateWithoutInstagramOAuthStatesInput>, UserUncheckedUpdateWithoutInstagramOAuthStatesInput>
  }

  export type InstagramAccountCreatetokenScopesInput = {
    set: string[]
  }

  export type UserCreateNestedOneWithoutInstagramAccountsInput = {
    create?: XOR<UserCreateWithoutInstagramAccountsInput, UserUncheckedCreateWithoutInstagramAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutInstagramAccountsInput
    connect?: UserWhereUniqueInput
  }

  export type AutomationRuleCreateNestedManyWithoutInstagramAccountInput = {
    create?: XOR<AutomationRuleCreateWithoutInstagramAccountInput, AutomationRuleUncheckedCreateWithoutInstagramAccountInput> | AutomationRuleCreateWithoutInstagramAccountInput[] | AutomationRuleUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: AutomationRuleCreateOrConnectWithoutInstagramAccountInput | AutomationRuleCreateOrConnectWithoutInstagramAccountInput[]
    createMany?: AutomationRuleCreateManyInstagramAccountInputEnvelope
    connect?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
  }

  export type DefaultReplyConfigCreateNestedOneWithoutInstagramAccountInput = {
    create?: XOR<DefaultReplyConfigCreateWithoutInstagramAccountInput, DefaultReplyConfigUncheckedCreateWithoutInstagramAccountInput>
    connectOrCreate?: DefaultReplyConfigCreateOrConnectWithoutInstagramAccountInput
    connect?: DefaultReplyConfigWhereUniqueInput
  }

  export type DefaultReplyRecipientStateCreateNestedManyWithoutInstagramAccountInput = {
    create?: XOR<DefaultReplyRecipientStateCreateWithoutInstagramAccountInput, DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput> | DefaultReplyRecipientStateCreateWithoutInstagramAccountInput[] | DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput | DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput[]
    createMany?: DefaultReplyRecipientStateCreateManyInstagramAccountInputEnvelope
    connect?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
  }

  export type WebhookEventCreateNestedManyWithoutInstagramAccountInput = {
    create?: XOR<WebhookEventCreateWithoutInstagramAccountInput, WebhookEventUncheckedCreateWithoutInstagramAccountInput> | WebhookEventCreateWithoutInstagramAccountInput[] | WebhookEventUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: WebhookEventCreateOrConnectWithoutInstagramAccountInput | WebhookEventCreateOrConnectWithoutInstagramAccountInput[]
    createMany?: WebhookEventCreateManyInstagramAccountInputEnvelope
    connect?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
  }

  export type ExecutionLogCreateNestedManyWithoutInstagramAccountInput = {
    create?: XOR<ExecutionLogCreateWithoutInstagramAccountInput, ExecutionLogUncheckedCreateWithoutInstagramAccountInput> | ExecutionLogCreateWithoutInstagramAccountInput[] | ExecutionLogUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutInstagramAccountInput | ExecutionLogCreateOrConnectWithoutInstagramAccountInput[]
    createMany?: ExecutionLogCreateManyInstagramAccountInputEnvelope
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
  }

  export type AutomationRuleUncheckedCreateNestedManyWithoutInstagramAccountInput = {
    create?: XOR<AutomationRuleCreateWithoutInstagramAccountInput, AutomationRuleUncheckedCreateWithoutInstagramAccountInput> | AutomationRuleCreateWithoutInstagramAccountInput[] | AutomationRuleUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: AutomationRuleCreateOrConnectWithoutInstagramAccountInput | AutomationRuleCreateOrConnectWithoutInstagramAccountInput[]
    createMany?: AutomationRuleCreateManyInstagramAccountInputEnvelope
    connect?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
  }

  export type DefaultReplyConfigUncheckedCreateNestedOneWithoutInstagramAccountInput = {
    create?: XOR<DefaultReplyConfigCreateWithoutInstagramAccountInput, DefaultReplyConfigUncheckedCreateWithoutInstagramAccountInput>
    connectOrCreate?: DefaultReplyConfigCreateOrConnectWithoutInstagramAccountInput
    connect?: DefaultReplyConfigWhereUniqueInput
  }

  export type DefaultReplyRecipientStateUncheckedCreateNestedManyWithoutInstagramAccountInput = {
    create?: XOR<DefaultReplyRecipientStateCreateWithoutInstagramAccountInput, DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput> | DefaultReplyRecipientStateCreateWithoutInstagramAccountInput[] | DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput | DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput[]
    createMany?: DefaultReplyRecipientStateCreateManyInstagramAccountInputEnvelope
    connect?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
  }

  export type WebhookEventUncheckedCreateNestedManyWithoutInstagramAccountInput = {
    create?: XOR<WebhookEventCreateWithoutInstagramAccountInput, WebhookEventUncheckedCreateWithoutInstagramAccountInput> | WebhookEventCreateWithoutInstagramAccountInput[] | WebhookEventUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: WebhookEventCreateOrConnectWithoutInstagramAccountInput | WebhookEventCreateOrConnectWithoutInstagramAccountInput[]
    createMany?: WebhookEventCreateManyInstagramAccountInputEnvelope
    connect?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
  }

  export type ExecutionLogUncheckedCreateNestedManyWithoutInstagramAccountInput = {
    create?: XOR<ExecutionLogCreateWithoutInstagramAccountInput, ExecutionLogUncheckedCreateWithoutInstagramAccountInput> | ExecutionLogCreateWithoutInstagramAccountInput[] | ExecutionLogUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutInstagramAccountInput | ExecutionLogCreateOrConnectWithoutInstagramAccountInput[]
    createMany?: ExecutionLogCreateManyInstagramAccountInputEnvelope
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type InstagramAccountUpdatetokenScopesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type EnumInstagramConnectionStatusFieldUpdateOperationsInput = {
    set?: $Enums.InstagramConnectionStatus
  }

  export type UserUpdateOneRequiredWithoutInstagramAccountsNestedInput = {
    create?: XOR<UserCreateWithoutInstagramAccountsInput, UserUncheckedCreateWithoutInstagramAccountsInput>
    connectOrCreate?: UserCreateOrConnectWithoutInstagramAccountsInput
    upsert?: UserUpsertWithoutInstagramAccountsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutInstagramAccountsInput, UserUpdateWithoutInstagramAccountsInput>, UserUncheckedUpdateWithoutInstagramAccountsInput>
  }

  export type AutomationRuleUpdateManyWithoutInstagramAccountNestedInput = {
    create?: XOR<AutomationRuleCreateWithoutInstagramAccountInput, AutomationRuleUncheckedCreateWithoutInstagramAccountInput> | AutomationRuleCreateWithoutInstagramAccountInput[] | AutomationRuleUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: AutomationRuleCreateOrConnectWithoutInstagramAccountInput | AutomationRuleCreateOrConnectWithoutInstagramAccountInput[]
    upsert?: AutomationRuleUpsertWithWhereUniqueWithoutInstagramAccountInput | AutomationRuleUpsertWithWhereUniqueWithoutInstagramAccountInput[]
    createMany?: AutomationRuleCreateManyInstagramAccountInputEnvelope
    set?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
    disconnect?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
    delete?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
    connect?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
    update?: AutomationRuleUpdateWithWhereUniqueWithoutInstagramAccountInput | AutomationRuleUpdateWithWhereUniqueWithoutInstagramAccountInput[]
    updateMany?: AutomationRuleUpdateManyWithWhereWithoutInstagramAccountInput | AutomationRuleUpdateManyWithWhereWithoutInstagramAccountInput[]
    deleteMany?: AutomationRuleScalarWhereInput | AutomationRuleScalarWhereInput[]
  }

  export type DefaultReplyConfigUpdateOneWithoutInstagramAccountNestedInput = {
    create?: XOR<DefaultReplyConfigCreateWithoutInstagramAccountInput, DefaultReplyConfigUncheckedCreateWithoutInstagramAccountInput>
    connectOrCreate?: DefaultReplyConfigCreateOrConnectWithoutInstagramAccountInput
    upsert?: DefaultReplyConfigUpsertWithoutInstagramAccountInput
    disconnect?: DefaultReplyConfigWhereInput | boolean
    delete?: DefaultReplyConfigWhereInput | boolean
    connect?: DefaultReplyConfigWhereUniqueInput
    update?: XOR<XOR<DefaultReplyConfigUpdateToOneWithWhereWithoutInstagramAccountInput, DefaultReplyConfigUpdateWithoutInstagramAccountInput>, DefaultReplyConfigUncheckedUpdateWithoutInstagramAccountInput>
  }

  export type DefaultReplyRecipientStateUpdateManyWithoutInstagramAccountNestedInput = {
    create?: XOR<DefaultReplyRecipientStateCreateWithoutInstagramAccountInput, DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput> | DefaultReplyRecipientStateCreateWithoutInstagramAccountInput[] | DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput | DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput[]
    upsert?: DefaultReplyRecipientStateUpsertWithWhereUniqueWithoutInstagramAccountInput | DefaultReplyRecipientStateUpsertWithWhereUniqueWithoutInstagramAccountInput[]
    createMany?: DefaultReplyRecipientStateCreateManyInstagramAccountInputEnvelope
    set?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
    disconnect?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
    delete?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
    connect?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
    update?: DefaultReplyRecipientStateUpdateWithWhereUniqueWithoutInstagramAccountInput | DefaultReplyRecipientStateUpdateWithWhereUniqueWithoutInstagramAccountInput[]
    updateMany?: DefaultReplyRecipientStateUpdateManyWithWhereWithoutInstagramAccountInput | DefaultReplyRecipientStateUpdateManyWithWhereWithoutInstagramAccountInput[]
    deleteMany?: DefaultReplyRecipientStateScalarWhereInput | DefaultReplyRecipientStateScalarWhereInput[]
  }

  export type WebhookEventUpdateManyWithoutInstagramAccountNestedInput = {
    create?: XOR<WebhookEventCreateWithoutInstagramAccountInput, WebhookEventUncheckedCreateWithoutInstagramAccountInput> | WebhookEventCreateWithoutInstagramAccountInput[] | WebhookEventUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: WebhookEventCreateOrConnectWithoutInstagramAccountInput | WebhookEventCreateOrConnectWithoutInstagramAccountInput[]
    upsert?: WebhookEventUpsertWithWhereUniqueWithoutInstagramAccountInput | WebhookEventUpsertWithWhereUniqueWithoutInstagramAccountInput[]
    createMany?: WebhookEventCreateManyInstagramAccountInputEnvelope
    set?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
    disconnect?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
    delete?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
    connect?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
    update?: WebhookEventUpdateWithWhereUniqueWithoutInstagramAccountInput | WebhookEventUpdateWithWhereUniqueWithoutInstagramAccountInput[]
    updateMany?: WebhookEventUpdateManyWithWhereWithoutInstagramAccountInput | WebhookEventUpdateManyWithWhereWithoutInstagramAccountInput[]
    deleteMany?: WebhookEventScalarWhereInput | WebhookEventScalarWhereInput[]
  }

  export type ExecutionLogUpdateManyWithoutInstagramAccountNestedInput = {
    create?: XOR<ExecutionLogCreateWithoutInstagramAccountInput, ExecutionLogUncheckedCreateWithoutInstagramAccountInput> | ExecutionLogCreateWithoutInstagramAccountInput[] | ExecutionLogUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutInstagramAccountInput | ExecutionLogCreateOrConnectWithoutInstagramAccountInput[]
    upsert?: ExecutionLogUpsertWithWhereUniqueWithoutInstagramAccountInput | ExecutionLogUpsertWithWhereUniqueWithoutInstagramAccountInput[]
    createMany?: ExecutionLogCreateManyInstagramAccountInputEnvelope
    set?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    disconnect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    delete?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    update?: ExecutionLogUpdateWithWhereUniqueWithoutInstagramAccountInput | ExecutionLogUpdateWithWhereUniqueWithoutInstagramAccountInput[]
    updateMany?: ExecutionLogUpdateManyWithWhereWithoutInstagramAccountInput | ExecutionLogUpdateManyWithWhereWithoutInstagramAccountInput[]
    deleteMany?: ExecutionLogScalarWhereInput | ExecutionLogScalarWhereInput[]
  }

  export type AutomationRuleUncheckedUpdateManyWithoutInstagramAccountNestedInput = {
    create?: XOR<AutomationRuleCreateWithoutInstagramAccountInput, AutomationRuleUncheckedCreateWithoutInstagramAccountInput> | AutomationRuleCreateWithoutInstagramAccountInput[] | AutomationRuleUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: AutomationRuleCreateOrConnectWithoutInstagramAccountInput | AutomationRuleCreateOrConnectWithoutInstagramAccountInput[]
    upsert?: AutomationRuleUpsertWithWhereUniqueWithoutInstagramAccountInput | AutomationRuleUpsertWithWhereUniqueWithoutInstagramAccountInput[]
    createMany?: AutomationRuleCreateManyInstagramAccountInputEnvelope
    set?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
    disconnect?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
    delete?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
    connect?: AutomationRuleWhereUniqueInput | AutomationRuleWhereUniqueInput[]
    update?: AutomationRuleUpdateWithWhereUniqueWithoutInstagramAccountInput | AutomationRuleUpdateWithWhereUniqueWithoutInstagramAccountInput[]
    updateMany?: AutomationRuleUpdateManyWithWhereWithoutInstagramAccountInput | AutomationRuleUpdateManyWithWhereWithoutInstagramAccountInput[]
    deleteMany?: AutomationRuleScalarWhereInput | AutomationRuleScalarWhereInput[]
  }

  export type DefaultReplyConfigUncheckedUpdateOneWithoutInstagramAccountNestedInput = {
    create?: XOR<DefaultReplyConfigCreateWithoutInstagramAccountInput, DefaultReplyConfigUncheckedCreateWithoutInstagramAccountInput>
    connectOrCreate?: DefaultReplyConfigCreateOrConnectWithoutInstagramAccountInput
    upsert?: DefaultReplyConfigUpsertWithoutInstagramAccountInput
    disconnect?: DefaultReplyConfigWhereInput | boolean
    delete?: DefaultReplyConfigWhereInput | boolean
    connect?: DefaultReplyConfigWhereUniqueInput
    update?: XOR<XOR<DefaultReplyConfigUpdateToOneWithWhereWithoutInstagramAccountInput, DefaultReplyConfigUpdateWithoutInstagramAccountInput>, DefaultReplyConfigUncheckedUpdateWithoutInstagramAccountInput>
  }

  export type DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountNestedInput = {
    create?: XOR<DefaultReplyRecipientStateCreateWithoutInstagramAccountInput, DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput> | DefaultReplyRecipientStateCreateWithoutInstagramAccountInput[] | DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput | DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput[]
    upsert?: DefaultReplyRecipientStateUpsertWithWhereUniqueWithoutInstagramAccountInput | DefaultReplyRecipientStateUpsertWithWhereUniqueWithoutInstagramAccountInput[]
    createMany?: DefaultReplyRecipientStateCreateManyInstagramAccountInputEnvelope
    set?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
    disconnect?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
    delete?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
    connect?: DefaultReplyRecipientStateWhereUniqueInput | DefaultReplyRecipientStateWhereUniqueInput[]
    update?: DefaultReplyRecipientStateUpdateWithWhereUniqueWithoutInstagramAccountInput | DefaultReplyRecipientStateUpdateWithWhereUniqueWithoutInstagramAccountInput[]
    updateMany?: DefaultReplyRecipientStateUpdateManyWithWhereWithoutInstagramAccountInput | DefaultReplyRecipientStateUpdateManyWithWhereWithoutInstagramAccountInput[]
    deleteMany?: DefaultReplyRecipientStateScalarWhereInput | DefaultReplyRecipientStateScalarWhereInput[]
  }

  export type WebhookEventUncheckedUpdateManyWithoutInstagramAccountNestedInput = {
    create?: XOR<WebhookEventCreateWithoutInstagramAccountInput, WebhookEventUncheckedCreateWithoutInstagramAccountInput> | WebhookEventCreateWithoutInstagramAccountInput[] | WebhookEventUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: WebhookEventCreateOrConnectWithoutInstagramAccountInput | WebhookEventCreateOrConnectWithoutInstagramAccountInput[]
    upsert?: WebhookEventUpsertWithWhereUniqueWithoutInstagramAccountInput | WebhookEventUpsertWithWhereUniqueWithoutInstagramAccountInput[]
    createMany?: WebhookEventCreateManyInstagramAccountInputEnvelope
    set?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
    disconnect?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
    delete?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
    connect?: WebhookEventWhereUniqueInput | WebhookEventWhereUniqueInput[]
    update?: WebhookEventUpdateWithWhereUniqueWithoutInstagramAccountInput | WebhookEventUpdateWithWhereUniqueWithoutInstagramAccountInput[]
    updateMany?: WebhookEventUpdateManyWithWhereWithoutInstagramAccountInput | WebhookEventUpdateManyWithWhereWithoutInstagramAccountInput[]
    deleteMany?: WebhookEventScalarWhereInput | WebhookEventScalarWhereInput[]
  }

  export type ExecutionLogUncheckedUpdateManyWithoutInstagramAccountNestedInput = {
    create?: XOR<ExecutionLogCreateWithoutInstagramAccountInput, ExecutionLogUncheckedCreateWithoutInstagramAccountInput> | ExecutionLogCreateWithoutInstagramAccountInput[] | ExecutionLogUncheckedCreateWithoutInstagramAccountInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutInstagramAccountInput | ExecutionLogCreateOrConnectWithoutInstagramAccountInput[]
    upsert?: ExecutionLogUpsertWithWhereUniqueWithoutInstagramAccountInput | ExecutionLogUpsertWithWhereUniqueWithoutInstagramAccountInput[]
    createMany?: ExecutionLogCreateManyInstagramAccountInputEnvelope
    set?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    disconnect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    delete?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    update?: ExecutionLogUpdateWithWhereUniqueWithoutInstagramAccountInput | ExecutionLogUpdateWithWhereUniqueWithoutInstagramAccountInput[]
    updateMany?: ExecutionLogUpdateManyWithWhereWithoutInstagramAccountInput | ExecutionLogUpdateManyWithWhereWithoutInstagramAccountInput[]
    deleteMany?: ExecutionLogScalarWhereInput | ExecutionLogScalarWhereInput[]
  }

  export type InstagramAccountCreateNestedOneWithoutAutomationRulesInput = {
    create?: XOR<InstagramAccountCreateWithoutAutomationRulesInput, InstagramAccountUncheckedCreateWithoutAutomationRulesInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutAutomationRulesInput
    connect?: InstagramAccountWhereUniqueInput
  }

  export type ExecutionLogCreateNestedManyWithoutAutomationRuleInput = {
    create?: XOR<ExecutionLogCreateWithoutAutomationRuleInput, ExecutionLogUncheckedCreateWithoutAutomationRuleInput> | ExecutionLogCreateWithoutAutomationRuleInput[] | ExecutionLogUncheckedCreateWithoutAutomationRuleInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutAutomationRuleInput | ExecutionLogCreateOrConnectWithoutAutomationRuleInput[]
    createMany?: ExecutionLogCreateManyAutomationRuleInputEnvelope
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
  }

  export type ExecutionLogUncheckedCreateNestedManyWithoutAutomationRuleInput = {
    create?: XOR<ExecutionLogCreateWithoutAutomationRuleInput, ExecutionLogUncheckedCreateWithoutAutomationRuleInput> | ExecutionLogCreateWithoutAutomationRuleInput[] | ExecutionLogUncheckedCreateWithoutAutomationRuleInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutAutomationRuleInput | ExecutionLogCreateOrConnectWithoutAutomationRuleInput[]
    createMany?: ExecutionLogCreateManyAutomationRuleInputEnvelope
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
  }

  export type EnumRuleTriggerTypeFieldUpdateOperationsInput = {
    set?: $Enums.RuleTriggerType
  }

  export type EnumRuleStatusFieldUpdateOperationsInput = {
    set?: $Enums.RuleStatus
  }

  export type InstagramAccountUpdateOneRequiredWithoutAutomationRulesNestedInput = {
    create?: XOR<InstagramAccountCreateWithoutAutomationRulesInput, InstagramAccountUncheckedCreateWithoutAutomationRulesInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutAutomationRulesInput
    upsert?: InstagramAccountUpsertWithoutAutomationRulesInput
    connect?: InstagramAccountWhereUniqueInput
    update?: XOR<XOR<InstagramAccountUpdateToOneWithWhereWithoutAutomationRulesInput, InstagramAccountUpdateWithoutAutomationRulesInput>, InstagramAccountUncheckedUpdateWithoutAutomationRulesInput>
  }

  export type ExecutionLogUpdateManyWithoutAutomationRuleNestedInput = {
    create?: XOR<ExecutionLogCreateWithoutAutomationRuleInput, ExecutionLogUncheckedCreateWithoutAutomationRuleInput> | ExecutionLogCreateWithoutAutomationRuleInput[] | ExecutionLogUncheckedCreateWithoutAutomationRuleInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutAutomationRuleInput | ExecutionLogCreateOrConnectWithoutAutomationRuleInput[]
    upsert?: ExecutionLogUpsertWithWhereUniqueWithoutAutomationRuleInput | ExecutionLogUpsertWithWhereUniqueWithoutAutomationRuleInput[]
    createMany?: ExecutionLogCreateManyAutomationRuleInputEnvelope
    set?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    disconnect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    delete?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    update?: ExecutionLogUpdateWithWhereUniqueWithoutAutomationRuleInput | ExecutionLogUpdateWithWhereUniqueWithoutAutomationRuleInput[]
    updateMany?: ExecutionLogUpdateManyWithWhereWithoutAutomationRuleInput | ExecutionLogUpdateManyWithWhereWithoutAutomationRuleInput[]
    deleteMany?: ExecutionLogScalarWhereInput | ExecutionLogScalarWhereInput[]
  }

  export type ExecutionLogUncheckedUpdateManyWithoutAutomationRuleNestedInput = {
    create?: XOR<ExecutionLogCreateWithoutAutomationRuleInput, ExecutionLogUncheckedCreateWithoutAutomationRuleInput> | ExecutionLogCreateWithoutAutomationRuleInput[] | ExecutionLogUncheckedCreateWithoutAutomationRuleInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutAutomationRuleInput | ExecutionLogCreateOrConnectWithoutAutomationRuleInput[]
    upsert?: ExecutionLogUpsertWithWhereUniqueWithoutAutomationRuleInput | ExecutionLogUpsertWithWhereUniqueWithoutAutomationRuleInput[]
    createMany?: ExecutionLogCreateManyAutomationRuleInputEnvelope
    set?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    disconnect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    delete?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    update?: ExecutionLogUpdateWithWhereUniqueWithoutAutomationRuleInput | ExecutionLogUpdateWithWhereUniqueWithoutAutomationRuleInput[]
    updateMany?: ExecutionLogUpdateManyWithWhereWithoutAutomationRuleInput | ExecutionLogUpdateManyWithWhereWithoutAutomationRuleInput[]
    deleteMany?: ExecutionLogScalarWhereInput | ExecutionLogScalarWhereInput[]
  }

  export type InstagramAccountCreateNestedOneWithoutDefaultReplyConfigInput = {
    create?: XOR<InstagramAccountCreateWithoutDefaultReplyConfigInput, InstagramAccountUncheckedCreateWithoutDefaultReplyConfigInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutDefaultReplyConfigInput
    connect?: InstagramAccountWhereUniqueInput
  }

  export type ExecutionLogCreateNestedManyWithoutDefaultReplyConfigInput = {
    create?: XOR<ExecutionLogCreateWithoutDefaultReplyConfigInput, ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput> | ExecutionLogCreateWithoutDefaultReplyConfigInput[] | ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput | ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput[]
    createMany?: ExecutionLogCreateManyDefaultReplyConfigInputEnvelope
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
  }

  export type ExecutionLogUncheckedCreateNestedManyWithoutDefaultReplyConfigInput = {
    create?: XOR<ExecutionLogCreateWithoutDefaultReplyConfigInput, ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput> | ExecutionLogCreateWithoutDefaultReplyConfigInput[] | ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput | ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput[]
    createMany?: ExecutionLogCreateManyDefaultReplyConfigInputEnvelope
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type InstagramAccountUpdateOneRequiredWithoutDefaultReplyConfigNestedInput = {
    create?: XOR<InstagramAccountCreateWithoutDefaultReplyConfigInput, InstagramAccountUncheckedCreateWithoutDefaultReplyConfigInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutDefaultReplyConfigInput
    upsert?: InstagramAccountUpsertWithoutDefaultReplyConfigInput
    connect?: InstagramAccountWhereUniqueInput
    update?: XOR<XOR<InstagramAccountUpdateToOneWithWhereWithoutDefaultReplyConfigInput, InstagramAccountUpdateWithoutDefaultReplyConfigInput>, InstagramAccountUncheckedUpdateWithoutDefaultReplyConfigInput>
  }

  export type ExecutionLogUpdateManyWithoutDefaultReplyConfigNestedInput = {
    create?: XOR<ExecutionLogCreateWithoutDefaultReplyConfigInput, ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput> | ExecutionLogCreateWithoutDefaultReplyConfigInput[] | ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput | ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput[]
    upsert?: ExecutionLogUpsertWithWhereUniqueWithoutDefaultReplyConfigInput | ExecutionLogUpsertWithWhereUniqueWithoutDefaultReplyConfigInput[]
    createMany?: ExecutionLogCreateManyDefaultReplyConfigInputEnvelope
    set?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    disconnect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    delete?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    update?: ExecutionLogUpdateWithWhereUniqueWithoutDefaultReplyConfigInput | ExecutionLogUpdateWithWhereUniqueWithoutDefaultReplyConfigInput[]
    updateMany?: ExecutionLogUpdateManyWithWhereWithoutDefaultReplyConfigInput | ExecutionLogUpdateManyWithWhereWithoutDefaultReplyConfigInput[]
    deleteMany?: ExecutionLogScalarWhereInput | ExecutionLogScalarWhereInput[]
  }

  export type ExecutionLogUncheckedUpdateManyWithoutDefaultReplyConfigNestedInput = {
    create?: XOR<ExecutionLogCreateWithoutDefaultReplyConfigInput, ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput> | ExecutionLogCreateWithoutDefaultReplyConfigInput[] | ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput[]
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput | ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput[]
    upsert?: ExecutionLogUpsertWithWhereUniqueWithoutDefaultReplyConfigInput | ExecutionLogUpsertWithWhereUniqueWithoutDefaultReplyConfigInput[]
    createMany?: ExecutionLogCreateManyDefaultReplyConfigInputEnvelope
    set?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    disconnect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    delete?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    connect?: ExecutionLogWhereUniqueInput | ExecutionLogWhereUniqueInput[]
    update?: ExecutionLogUpdateWithWhereUniqueWithoutDefaultReplyConfigInput | ExecutionLogUpdateWithWhereUniqueWithoutDefaultReplyConfigInput[]
    updateMany?: ExecutionLogUpdateManyWithWhereWithoutDefaultReplyConfigInput | ExecutionLogUpdateManyWithWhereWithoutDefaultReplyConfigInput[]
    deleteMany?: ExecutionLogScalarWhereInput | ExecutionLogScalarWhereInput[]
  }

  export type InstagramAccountCreateNestedOneWithoutDefaultReplyStatesInput = {
    create?: XOR<InstagramAccountCreateWithoutDefaultReplyStatesInput, InstagramAccountUncheckedCreateWithoutDefaultReplyStatesInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutDefaultReplyStatesInput
    connect?: InstagramAccountWhereUniqueInput
  }

  export type InstagramAccountUpdateOneRequiredWithoutDefaultReplyStatesNestedInput = {
    create?: XOR<InstagramAccountCreateWithoutDefaultReplyStatesInput, InstagramAccountUncheckedCreateWithoutDefaultReplyStatesInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutDefaultReplyStatesInput
    upsert?: InstagramAccountUpsertWithoutDefaultReplyStatesInput
    connect?: InstagramAccountWhereUniqueInput
    update?: XOR<XOR<InstagramAccountUpdateToOneWithWhereWithoutDefaultReplyStatesInput, InstagramAccountUpdateWithoutDefaultReplyStatesInput>, InstagramAccountUncheckedUpdateWithoutDefaultReplyStatesInput>
  }

  export type InstagramAccountCreateNestedOneWithoutWebhookEventsInput = {
    create?: XOR<InstagramAccountCreateWithoutWebhookEventsInput, InstagramAccountUncheckedCreateWithoutWebhookEventsInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutWebhookEventsInput
    connect?: InstagramAccountWhereUniqueInput
  }

  export type ExecutionLogCreateNestedOneWithoutWebhookEventInput = {
    create?: XOR<ExecutionLogCreateWithoutWebhookEventInput, ExecutionLogUncheckedCreateWithoutWebhookEventInput>
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutWebhookEventInput
    connect?: ExecutionLogWhereUniqueInput
  }

  export type ExecutionLogUncheckedCreateNestedOneWithoutWebhookEventInput = {
    create?: XOR<ExecutionLogCreateWithoutWebhookEventInput, ExecutionLogUncheckedCreateWithoutWebhookEventInput>
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutWebhookEventInput
    connect?: ExecutionLogWhereUniqueInput
  }

  export type EnumWebhookEventTypeFieldUpdateOperationsInput = {
    set?: $Enums.WebhookEventType
  }

  export type EnumWebhookEventStatusFieldUpdateOperationsInput = {
    set?: $Enums.WebhookEventStatus
  }

  export type InstagramAccountUpdateOneWithoutWebhookEventsNestedInput = {
    create?: XOR<InstagramAccountCreateWithoutWebhookEventsInput, InstagramAccountUncheckedCreateWithoutWebhookEventsInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutWebhookEventsInput
    upsert?: InstagramAccountUpsertWithoutWebhookEventsInput
    disconnect?: InstagramAccountWhereInput | boolean
    delete?: InstagramAccountWhereInput | boolean
    connect?: InstagramAccountWhereUniqueInput
    update?: XOR<XOR<InstagramAccountUpdateToOneWithWhereWithoutWebhookEventsInput, InstagramAccountUpdateWithoutWebhookEventsInput>, InstagramAccountUncheckedUpdateWithoutWebhookEventsInput>
  }

  export type ExecutionLogUpdateOneWithoutWebhookEventNestedInput = {
    create?: XOR<ExecutionLogCreateWithoutWebhookEventInput, ExecutionLogUncheckedCreateWithoutWebhookEventInput>
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutWebhookEventInput
    upsert?: ExecutionLogUpsertWithoutWebhookEventInput
    disconnect?: ExecutionLogWhereInput | boolean
    delete?: ExecutionLogWhereInput | boolean
    connect?: ExecutionLogWhereUniqueInput
    update?: XOR<XOR<ExecutionLogUpdateToOneWithWhereWithoutWebhookEventInput, ExecutionLogUpdateWithoutWebhookEventInput>, ExecutionLogUncheckedUpdateWithoutWebhookEventInput>
  }

  export type ExecutionLogUncheckedUpdateOneWithoutWebhookEventNestedInput = {
    create?: XOR<ExecutionLogCreateWithoutWebhookEventInput, ExecutionLogUncheckedCreateWithoutWebhookEventInput>
    connectOrCreate?: ExecutionLogCreateOrConnectWithoutWebhookEventInput
    upsert?: ExecutionLogUpsertWithoutWebhookEventInput
    disconnect?: ExecutionLogWhereInput | boolean
    delete?: ExecutionLogWhereInput | boolean
    connect?: ExecutionLogWhereUniqueInput
    update?: XOR<XOR<ExecutionLogUpdateToOneWithWhereWithoutWebhookEventInput, ExecutionLogUpdateWithoutWebhookEventInput>, ExecutionLogUncheckedUpdateWithoutWebhookEventInput>
  }

  export type WebhookEventCreateNestedOneWithoutExecutionLogInput = {
    create?: XOR<WebhookEventCreateWithoutExecutionLogInput, WebhookEventUncheckedCreateWithoutExecutionLogInput>
    connectOrCreate?: WebhookEventCreateOrConnectWithoutExecutionLogInput
    connect?: WebhookEventWhereUniqueInput
  }

  export type InstagramAccountCreateNestedOneWithoutExecutionLogsInput = {
    create?: XOR<InstagramAccountCreateWithoutExecutionLogsInput, InstagramAccountUncheckedCreateWithoutExecutionLogsInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutExecutionLogsInput
    connect?: InstagramAccountWhereUniqueInput
  }

  export type AutomationRuleCreateNestedOneWithoutExecutionLogsInput = {
    create?: XOR<AutomationRuleCreateWithoutExecutionLogsInput, AutomationRuleUncheckedCreateWithoutExecutionLogsInput>
    connectOrCreate?: AutomationRuleCreateOrConnectWithoutExecutionLogsInput
    connect?: AutomationRuleWhereUniqueInput
  }

  export type DefaultReplyConfigCreateNestedOneWithoutExecutionLogsInput = {
    create?: XOR<DefaultReplyConfigCreateWithoutExecutionLogsInput, DefaultReplyConfigUncheckedCreateWithoutExecutionLogsInput>
    connectOrCreate?: DefaultReplyConfigCreateOrConnectWithoutExecutionLogsInput
    connect?: DefaultReplyConfigWhereUniqueInput
  }

  export type EnumExecutionStatusFieldUpdateOperationsInput = {
    set?: $Enums.ExecutionStatus
  }

  export type WebhookEventUpdateOneRequiredWithoutExecutionLogNestedInput = {
    create?: XOR<WebhookEventCreateWithoutExecutionLogInput, WebhookEventUncheckedCreateWithoutExecutionLogInput>
    connectOrCreate?: WebhookEventCreateOrConnectWithoutExecutionLogInput
    upsert?: WebhookEventUpsertWithoutExecutionLogInput
    connect?: WebhookEventWhereUniqueInput
    update?: XOR<XOR<WebhookEventUpdateToOneWithWhereWithoutExecutionLogInput, WebhookEventUpdateWithoutExecutionLogInput>, WebhookEventUncheckedUpdateWithoutExecutionLogInput>
  }

  export type InstagramAccountUpdateOneRequiredWithoutExecutionLogsNestedInput = {
    create?: XOR<InstagramAccountCreateWithoutExecutionLogsInput, InstagramAccountUncheckedCreateWithoutExecutionLogsInput>
    connectOrCreate?: InstagramAccountCreateOrConnectWithoutExecutionLogsInput
    upsert?: InstagramAccountUpsertWithoutExecutionLogsInput
    connect?: InstagramAccountWhereUniqueInput
    update?: XOR<XOR<InstagramAccountUpdateToOneWithWhereWithoutExecutionLogsInput, InstagramAccountUpdateWithoutExecutionLogsInput>, InstagramAccountUncheckedUpdateWithoutExecutionLogsInput>
  }

  export type AutomationRuleUpdateOneWithoutExecutionLogsNestedInput = {
    create?: XOR<AutomationRuleCreateWithoutExecutionLogsInput, AutomationRuleUncheckedCreateWithoutExecutionLogsInput>
    connectOrCreate?: AutomationRuleCreateOrConnectWithoutExecutionLogsInput
    upsert?: AutomationRuleUpsertWithoutExecutionLogsInput
    disconnect?: AutomationRuleWhereInput | boolean
    delete?: AutomationRuleWhereInput | boolean
    connect?: AutomationRuleWhereUniqueInput
    update?: XOR<XOR<AutomationRuleUpdateToOneWithWhereWithoutExecutionLogsInput, AutomationRuleUpdateWithoutExecutionLogsInput>, AutomationRuleUncheckedUpdateWithoutExecutionLogsInput>
  }

  export type DefaultReplyConfigUpdateOneWithoutExecutionLogsNestedInput = {
    create?: XOR<DefaultReplyConfigCreateWithoutExecutionLogsInput, DefaultReplyConfigUncheckedCreateWithoutExecutionLogsInput>
    connectOrCreate?: DefaultReplyConfigCreateOrConnectWithoutExecutionLogsInput
    upsert?: DefaultReplyConfigUpsertWithoutExecutionLogsInput
    disconnect?: DefaultReplyConfigWhereInput | boolean
    delete?: DefaultReplyConfigWhereInput | boolean
    connect?: DefaultReplyConfigWhereUniqueInput
    update?: XOR<XOR<DefaultReplyConfigUpdateToOneWithWhereWithoutExecutionLogsInput, DefaultReplyConfigUpdateWithoutExecutionLogsInput>, DefaultReplyConfigUncheckedUpdateWithoutExecutionLogsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumInstagramConnectionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InstagramConnectionStatus | EnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InstagramConnectionStatus[] | ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InstagramConnectionStatus[] | ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInstagramConnectionStatusFilter<$PrismaModel> | $Enums.InstagramConnectionStatus
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumInstagramConnectionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InstagramConnectionStatus | EnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.InstagramConnectionStatus[] | ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.InstagramConnectionStatus[] | ListEnumInstagramConnectionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumInstagramConnectionStatusWithAggregatesFilter<$PrismaModel> | $Enums.InstagramConnectionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumInstagramConnectionStatusFilter<$PrismaModel>
    _max?: NestedEnumInstagramConnectionStatusFilter<$PrismaModel>
  }

  export type NestedEnumRuleTriggerTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.RuleTriggerType | EnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    in?: $Enums.RuleTriggerType[] | ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.RuleTriggerType[] | ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumRuleTriggerTypeFilter<$PrismaModel> | $Enums.RuleTriggerType
  }

  export type NestedEnumRuleStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.RuleStatus | EnumRuleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RuleStatus[] | ListEnumRuleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RuleStatus[] | ListEnumRuleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRuleStatusFilter<$PrismaModel> | $Enums.RuleStatus
  }

  export type NestedEnumRuleTriggerTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RuleTriggerType | EnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    in?: $Enums.RuleTriggerType[] | ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.RuleTriggerType[] | ListEnumRuleTriggerTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumRuleTriggerTypeWithAggregatesFilter<$PrismaModel> | $Enums.RuleTriggerType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRuleTriggerTypeFilter<$PrismaModel>
    _max?: NestedEnumRuleTriggerTypeFilter<$PrismaModel>
  }

  export type NestedEnumRuleStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RuleStatus | EnumRuleStatusFieldRefInput<$PrismaModel>
    in?: $Enums.RuleStatus[] | ListEnumRuleStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.RuleStatus[] | ListEnumRuleStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumRuleStatusWithAggregatesFilter<$PrismaModel> | $Enums.RuleStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRuleStatusFilter<$PrismaModel>
    _max?: NestedEnumRuleStatusFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumWebhookEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventType | EnumWebhookEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventType[] | ListEnumWebhookEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventType[] | ListEnumWebhookEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventTypeFilter<$PrismaModel> | $Enums.WebhookEventType
  }

  export type NestedEnumWebhookEventStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventStatus | EnumWebhookEventStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventStatusFilter<$PrismaModel> | $Enums.WebhookEventStatus
  }

  export type NestedEnumWebhookEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventType | EnumWebhookEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventType[] | ListEnumWebhookEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventType[] | ListEnumWebhookEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.WebhookEventType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWebhookEventTypeFilter<$PrismaModel>
    _max?: NestedEnumWebhookEventTypeFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedEnumWebhookEventStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WebhookEventStatus | EnumWebhookEventStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WebhookEventStatus[] | ListEnumWebhookEventStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWebhookEventStatusWithAggregatesFilter<$PrismaModel> | $Enums.WebhookEventStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWebhookEventStatusFilter<$PrismaModel>
    _max?: NestedEnumWebhookEventStatusFilter<$PrismaModel>
  }

  export type NestedEnumExecutionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ExecutionStatus | EnumExecutionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ExecutionStatus[] | ListEnumExecutionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ExecutionStatus[] | ListEnumExecutionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumExecutionStatusFilter<$PrismaModel> | $Enums.ExecutionStatus
  }

  export type NestedEnumExecutionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ExecutionStatus | EnumExecutionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ExecutionStatus[] | ListEnumExecutionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ExecutionStatus[] | ListEnumExecutionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumExecutionStatusWithAggregatesFilter<$PrismaModel> | $Enums.ExecutionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumExecutionStatusFilter<$PrismaModel>
    _max?: NestedEnumExecutionStatusFilter<$PrismaModel>
  }

  export type InstagramAccountCreateWithoutUserInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    automationRules?: AutomationRuleCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountUncheckedCreateWithoutUserInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    automationRules?: AutomationRuleUncheckedCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventUncheckedCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountCreateOrConnectWithoutUserInput = {
    where: InstagramAccountWhereUniqueInput
    create: XOR<InstagramAccountCreateWithoutUserInput, InstagramAccountUncheckedCreateWithoutUserInput>
  }

  export type InstagramAccountCreateManyUserInputEnvelope = {
    data: InstagramAccountCreateManyUserInput | InstagramAccountCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type InstagramOAuthStateCreateWithoutUserInput = {
    id?: string
    stateHash: string
    returnRoute: string
    accountId?: string | null
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InstagramOAuthStateUncheckedCreateWithoutUserInput = {
    id?: string
    stateHash: string
    returnRoute: string
    accountId?: string | null
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InstagramOAuthStateCreateOrConnectWithoutUserInput = {
    where: InstagramOAuthStateWhereUniqueInput
    create: XOR<InstagramOAuthStateCreateWithoutUserInput, InstagramOAuthStateUncheckedCreateWithoutUserInput>
  }

  export type InstagramOAuthStateCreateManyUserInputEnvelope = {
    data: InstagramOAuthStateCreateManyUserInput | InstagramOAuthStateCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type InstagramAccountUpsertWithWhereUniqueWithoutUserInput = {
    where: InstagramAccountWhereUniqueInput
    update: XOR<InstagramAccountUpdateWithoutUserInput, InstagramAccountUncheckedUpdateWithoutUserInput>
    create: XOR<InstagramAccountCreateWithoutUserInput, InstagramAccountUncheckedCreateWithoutUserInput>
  }

  export type InstagramAccountUpdateWithWhereUniqueWithoutUserInput = {
    where: InstagramAccountWhereUniqueInput
    data: XOR<InstagramAccountUpdateWithoutUserInput, InstagramAccountUncheckedUpdateWithoutUserInput>
  }

  export type InstagramAccountUpdateManyWithWhereWithoutUserInput = {
    where: InstagramAccountScalarWhereInput
    data: XOR<InstagramAccountUpdateManyMutationInput, InstagramAccountUncheckedUpdateManyWithoutUserInput>
  }

  export type InstagramAccountScalarWhereInput = {
    AND?: InstagramAccountScalarWhereInput | InstagramAccountScalarWhereInput[]
    OR?: InstagramAccountScalarWhereInput[]
    NOT?: InstagramAccountScalarWhereInput | InstagramAccountScalarWhereInput[]
    id?: StringFilter<"InstagramAccount"> | string
    userId?: StringFilter<"InstagramAccount"> | string
    instagramUserId?: StringFilter<"InstagramAccount"> | string
    instagramWebhookUserId?: StringNullableFilter<"InstagramAccount"> | string | null
    username?: StringFilter<"InstagramAccount"> | string
    tokenCiphertext?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenIv?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenAuthTag?: StringNullableFilter<"InstagramAccount"> | string | null
    tokenKeyVersion?: IntNullableFilter<"InstagramAccount"> | number | null
    tokenExpiresAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    tokenScopes?: StringNullableListFilter<"InstagramAccount">
    connectionStatus?: EnumInstagramConnectionStatusFilter<"InstagramAccount"> | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFilter<"InstagramAccount"> | Date | string
    lastValidatedAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    disconnectedAt?: DateTimeNullableFilter<"InstagramAccount"> | Date | string | null
    createdAt?: DateTimeFilter<"InstagramAccount"> | Date | string
    updatedAt?: DateTimeFilter<"InstagramAccount"> | Date | string
  }

  export type InstagramOAuthStateUpsertWithWhereUniqueWithoutUserInput = {
    where: InstagramOAuthStateWhereUniqueInput
    update: XOR<InstagramOAuthStateUpdateWithoutUserInput, InstagramOAuthStateUncheckedUpdateWithoutUserInput>
    create: XOR<InstagramOAuthStateCreateWithoutUserInput, InstagramOAuthStateUncheckedCreateWithoutUserInput>
  }

  export type InstagramOAuthStateUpdateWithWhereUniqueWithoutUserInput = {
    where: InstagramOAuthStateWhereUniqueInput
    data: XOR<InstagramOAuthStateUpdateWithoutUserInput, InstagramOAuthStateUncheckedUpdateWithoutUserInput>
  }

  export type InstagramOAuthStateUpdateManyWithWhereWithoutUserInput = {
    where: InstagramOAuthStateScalarWhereInput
    data: XOR<InstagramOAuthStateUpdateManyMutationInput, InstagramOAuthStateUncheckedUpdateManyWithoutUserInput>
  }

  export type InstagramOAuthStateScalarWhereInput = {
    AND?: InstagramOAuthStateScalarWhereInput | InstagramOAuthStateScalarWhereInput[]
    OR?: InstagramOAuthStateScalarWhereInput[]
    NOT?: InstagramOAuthStateScalarWhereInput | InstagramOAuthStateScalarWhereInput[]
    id?: StringFilter<"InstagramOAuthState"> | string
    userId?: StringFilter<"InstagramOAuthState"> | string
    stateHash?: StringFilter<"InstagramOAuthState"> | string
    returnRoute?: StringFilter<"InstagramOAuthState"> | string
    accountId?: StringNullableFilter<"InstagramOAuthState"> | string | null
    expiresAt?: DateTimeFilter<"InstagramOAuthState"> | Date | string
    consumedAt?: DateTimeNullableFilter<"InstagramOAuthState"> | Date | string | null
    createdAt?: DateTimeFilter<"InstagramOAuthState"> | Date | string
  }

  export type UserCreateWithoutInstagramOAuthStatesInput = {
    id?: string
    clerkUserId: string
    primaryEmail?: string | null
    displayName?: string | null
    avatarUrl?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccounts?: InstagramAccountCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutInstagramOAuthStatesInput = {
    id?: string
    clerkUserId: string
    primaryEmail?: string | null
    displayName?: string | null
    avatarUrl?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccounts?: InstagramAccountUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutInstagramOAuthStatesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutInstagramOAuthStatesInput, UserUncheckedCreateWithoutInstagramOAuthStatesInput>
  }

  export type UserUpsertWithoutInstagramOAuthStatesInput = {
    update: XOR<UserUpdateWithoutInstagramOAuthStatesInput, UserUncheckedUpdateWithoutInstagramOAuthStatesInput>
    create: XOR<UserCreateWithoutInstagramOAuthStatesInput, UserUncheckedCreateWithoutInstagramOAuthStatesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutInstagramOAuthStatesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutInstagramOAuthStatesInput, UserUncheckedUpdateWithoutInstagramOAuthStatesInput>
  }

  export type UserUpdateWithoutInstagramOAuthStatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkUserId?: StringFieldUpdateOperationsInput | string
    primaryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccounts?: InstagramAccountUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutInstagramOAuthStatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkUserId?: StringFieldUpdateOperationsInput | string
    primaryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccounts?: InstagramAccountUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutInstagramAccountsInput = {
    id?: string
    clerkUserId: string
    primaryEmail?: string | null
    displayName?: string | null
    avatarUrl?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramOAuthStates?: InstagramOAuthStateCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutInstagramAccountsInput = {
    id?: string
    clerkUserId: string
    primaryEmail?: string | null
    displayName?: string | null
    avatarUrl?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramOAuthStates?: InstagramOAuthStateUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutInstagramAccountsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutInstagramAccountsInput, UserUncheckedCreateWithoutInstagramAccountsInput>
  }

  export type AutomationRuleCreateWithoutInstagramAccountInput = {
    id?: string
    triggerType: $Enums.RuleTriggerType
    postId?: string | null
    keyword?: string | null
    keywordNormalized?: string | null
    replyMessage: string
    linkUrl?: string | null
    status?: $Enums.RuleStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    executionLogs?: ExecutionLogCreateNestedManyWithoutAutomationRuleInput
  }

  export type AutomationRuleUncheckedCreateWithoutInstagramAccountInput = {
    id?: string
    triggerType: $Enums.RuleTriggerType
    postId?: string | null
    keyword?: string | null
    keywordNormalized?: string | null
    replyMessage: string
    linkUrl?: string | null
    status?: $Enums.RuleStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutAutomationRuleInput
  }

  export type AutomationRuleCreateOrConnectWithoutInstagramAccountInput = {
    where: AutomationRuleWhereUniqueInput
    create: XOR<AutomationRuleCreateWithoutInstagramAccountInput, AutomationRuleUncheckedCreateWithoutInstagramAccountInput>
  }

  export type AutomationRuleCreateManyInstagramAccountInputEnvelope = {
    data: AutomationRuleCreateManyInstagramAccountInput | AutomationRuleCreateManyInstagramAccountInput[]
    skipDuplicates?: boolean
  }

  export type DefaultReplyConfigCreateWithoutInstagramAccountInput = {
    id?: string
    enabled?: boolean
    replyMessage: string
    linkUrl?: string | null
    cooldownSeconds?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    executionLogs?: ExecutionLogCreateNestedManyWithoutDefaultReplyConfigInput
  }

  export type DefaultReplyConfigUncheckedCreateWithoutInstagramAccountInput = {
    id?: string
    enabled?: boolean
    replyMessage: string
    linkUrl?: string | null
    cooldownSeconds?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutDefaultReplyConfigInput
  }

  export type DefaultReplyConfigCreateOrConnectWithoutInstagramAccountInput = {
    where: DefaultReplyConfigWhereUniqueInput
    create: XOR<DefaultReplyConfigCreateWithoutInstagramAccountInput, DefaultReplyConfigUncheckedCreateWithoutInstagramAccountInput>
  }

  export type DefaultReplyRecipientStateCreateWithoutInstagramAccountInput = {
    id?: string
    externalRecipientId: string
    blockedUntil?: Date | string | null
    lastAttemptAt?: Date | string | null
    lastSentAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput = {
    id?: string
    externalRecipientId: string
    blockedUntil?: Date | string | null
    lastAttemptAt?: Date | string | null
    lastSentAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DefaultReplyRecipientStateCreateOrConnectWithoutInstagramAccountInput = {
    where: DefaultReplyRecipientStateWhereUniqueInput
    create: XOR<DefaultReplyRecipientStateCreateWithoutInstagramAccountInput, DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput>
  }

  export type DefaultReplyRecipientStateCreateManyInstagramAccountInputEnvelope = {
    data: DefaultReplyRecipientStateCreateManyInstagramAccountInput | DefaultReplyRecipientStateCreateManyInstagramAccountInput[]
    skipDuplicates?: boolean
  }

  export type WebhookEventCreateWithoutInstagramAccountInput = {
    id?: string
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion?: number
    normalizedPayload: JsonNullValueInput | InputJsonValue
    status?: $Enums.WebhookEventStatus
    deliveryCount?: number
    attemptCount?: number
    receivedAt?: Date | string
    lastReceivedAt?: Date | string
    processingStartedAt?: Date | string | null
    processedAt?: Date | string | null
    lastErrorCode?: string | null
    lastErrorMessage?: string | null
    executionLog?: ExecutionLogCreateNestedOneWithoutWebhookEventInput
  }

  export type WebhookEventUncheckedCreateWithoutInstagramAccountInput = {
    id?: string
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion?: number
    normalizedPayload: JsonNullValueInput | InputJsonValue
    status?: $Enums.WebhookEventStatus
    deliveryCount?: number
    attemptCount?: number
    receivedAt?: Date | string
    lastReceivedAt?: Date | string
    processingStartedAt?: Date | string | null
    processedAt?: Date | string | null
    lastErrorCode?: string | null
    lastErrorMessage?: string | null
    executionLog?: ExecutionLogUncheckedCreateNestedOneWithoutWebhookEventInput
  }

  export type WebhookEventCreateOrConnectWithoutInstagramAccountInput = {
    where: WebhookEventWhereUniqueInput
    create: XOR<WebhookEventCreateWithoutInstagramAccountInput, WebhookEventUncheckedCreateWithoutInstagramAccountInput>
  }

  export type WebhookEventCreateManyInstagramAccountInputEnvelope = {
    data: WebhookEventCreateManyInstagramAccountInput | WebhookEventCreateManyInstagramAccountInput[]
    skipDuplicates?: boolean
  }

  export type ExecutionLogCreateWithoutInstagramAccountInput = {
    id?: string
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
    webhookEvent: WebhookEventCreateNestedOneWithoutExecutionLogInput
    automationRule?: AutomationRuleCreateNestedOneWithoutExecutionLogsInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutExecutionLogsInput
  }

  export type ExecutionLogUncheckedCreateWithoutInstagramAccountInput = {
    id?: string
    webhookEventId: string
    automationRuleId?: string | null
    defaultReplyConfigId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type ExecutionLogCreateOrConnectWithoutInstagramAccountInput = {
    where: ExecutionLogWhereUniqueInput
    create: XOR<ExecutionLogCreateWithoutInstagramAccountInput, ExecutionLogUncheckedCreateWithoutInstagramAccountInput>
  }

  export type ExecutionLogCreateManyInstagramAccountInputEnvelope = {
    data: ExecutionLogCreateManyInstagramAccountInput | ExecutionLogCreateManyInstagramAccountInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutInstagramAccountsInput = {
    update: XOR<UserUpdateWithoutInstagramAccountsInput, UserUncheckedUpdateWithoutInstagramAccountsInput>
    create: XOR<UserCreateWithoutInstagramAccountsInput, UserUncheckedCreateWithoutInstagramAccountsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutInstagramAccountsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutInstagramAccountsInput, UserUncheckedUpdateWithoutInstagramAccountsInput>
  }

  export type UserUpdateWithoutInstagramAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkUserId?: StringFieldUpdateOperationsInput | string
    primaryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramOAuthStates?: InstagramOAuthStateUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutInstagramAccountsInput = {
    id?: StringFieldUpdateOperationsInput | string
    clerkUserId?: StringFieldUpdateOperationsInput | string
    primaryEmail?: NullableStringFieldUpdateOperationsInput | string | null
    displayName?: NullableStringFieldUpdateOperationsInput | string | null
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramOAuthStates?: InstagramOAuthStateUncheckedUpdateManyWithoutUserNestedInput
  }

  export type AutomationRuleUpsertWithWhereUniqueWithoutInstagramAccountInput = {
    where: AutomationRuleWhereUniqueInput
    update: XOR<AutomationRuleUpdateWithoutInstagramAccountInput, AutomationRuleUncheckedUpdateWithoutInstagramAccountInput>
    create: XOR<AutomationRuleCreateWithoutInstagramAccountInput, AutomationRuleUncheckedCreateWithoutInstagramAccountInput>
  }

  export type AutomationRuleUpdateWithWhereUniqueWithoutInstagramAccountInput = {
    where: AutomationRuleWhereUniqueInput
    data: XOR<AutomationRuleUpdateWithoutInstagramAccountInput, AutomationRuleUncheckedUpdateWithoutInstagramAccountInput>
  }

  export type AutomationRuleUpdateManyWithWhereWithoutInstagramAccountInput = {
    where: AutomationRuleScalarWhereInput
    data: XOR<AutomationRuleUpdateManyMutationInput, AutomationRuleUncheckedUpdateManyWithoutInstagramAccountInput>
  }

  export type AutomationRuleScalarWhereInput = {
    AND?: AutomationRuleScalarWhereInput | AutomationRuleScalarWhereInput[]
    OR?: AutomationRuleScalarWhereInput[]
    NOT?: AutomationRuleScalarWhereInput | AutomationRuleScalarWhereInput[]
    id?: StringFilter<"AutomationRule"> | string
    instagramAccountId?: StringFilter<"AutomationRule"> | string
    triggerType?: EnumRuleTriggerTypeFilter<"AutomationRule"> | $Enums.RuleTriggerType
    postId?: StringNullableFilter<"AutomationRule"> | string | null
    keyword?: StringNullableFilter<"AutomationRule"> | string | null
    keywordNormalized?: StringNullableFilter<"AutomationRule"> | string | null
    replyMessage?: StringFilter<"AutomationRule"> | string
    linkUrl?: StringNullableFilter<"AutomationRule"> | string | null
    status?: EnumRuleStatusFilter<"AutomationRule"> | $Enums.RuleStatus
    createdAt?: DateTimeFilter<"AutomationRule"> | Date | string
    updatedAt?: DateTimeFilter<"AutomationRule"> | Date | string
  }

  export type DefaultReplyConfigUpsertWithoutInstagramAccountInput = {
    update: XOR<DefaultReplyConfigUpdateWithoutInstagramAccountInput, DefaultReplyConfigUncheckedUpdateWithoutInstagramAccountInput>
    create: XOR<DefaultReplyConfigCreateWithoutInstagramAccountInput, DefaultReplyConfigUncheckedCreateWithoutInstagramAccountInput>
    where?: DefaultReplyConfigWhereInput
  }

  export type DefaultReplyConfigUpdateToOneWithWhereWithoutInstagramAccountInput = {
    where?: DefaultReplyConfigWhereInput
    data: XOR<DefaultReplyConfigUpdateWithoutInstagramAccountInput, DefaultReplyConfigUncheckedUpdateWithoutInstagramAccountInput>
  }

  export type DefaultReplyConfigUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    cooldownSeconds?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    executionLogs?: ExecutionLogUpdateManyWithoutDefaultReplyConfigNestedInput
  }

  export type DefaultReplyConfigUncheckedUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    cooldownSeconds?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutDefaultReplyConfigNestedInput
  }

  export type DefaultReplyRecipientStateUpsertWithWhereUniqueWithoutInstagramAccountInput = {
    where: DefaultReplyRecipientStateWhereUniqueInput
    update: XOR<DefaultReplyRecipientStateUpdateWithoutInstagramAccountInput, DefaultReplyRecipientStateUncheckedUpdateWithoutInstagramAccountInput>
    create: XOR<DefaultReplyRecipientStateCreateWithoutInstagramAccountInput, DefaultReplyRecipientStateUncheckedCreateWithoutInstagramAccountInput>
  }

  export type DefaultReplyRecipientStateUpdateWithWhereUniqueWithoutInstagramAccountInput = {
    where: DefaultReplyRecipientStateWhereUniqueInput
    data: XOR<DefaultReplyRecipientStateUpdateWithoutInstagramAccountInput, DefaultReplyRecipientStateUncheckedUpdateWithoutInstagramAccountInput>
  }

  export type DefaultReplyRecipientStateUpdateManyWithWhereWithoutInstagramAccountInput = {
    where: DefaultReplyRecipientStateScalarWhereInput
    data: XOR<DefaultReplyRecipientStateUpdateManyMutationInput, DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountInput>
  }

  export type DefaultReplyRecipientStateScalarWhereInput = {
    AND?: DefaultReplyRecipientStateScalarWhereInput | DefaultReplyRecipientStateScalarWhereInput[]
    OR?: DefaultReplyRecipientStateScalarWhereInput[]
    NOT?: DefaultReplyRecipientStateScalarWhereInput | DefaultReplyRecipientStateScalarWhereInput[]
    id?: StringFilter<"DefaultReplyRecipientState"> | string
    instagramAccountId?: StringFilter<"DefaultReplyRecipientState"> | string
    externalRecipientId?: StringFilter<"DefaultReplyRecipientState"> | string
    blockedUntil?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    lastAttemptAt?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    lastSentAt?: DateTimeNullableFilter<"DefaultReplyRecipientState"> | Date | string | null
    createdAt?: DateTimeFilter<"DefaultReplyRecipientState"> | Date | string
    updatedAt?: DateTimeFilter<"DefaultReplyRecipientState"> | Date | string
  }

  export type WebhookEventUpsertWithWhereUniqueWithoutInstagramAccountInput = {
    where: WebhookEventWhereUniqueInput
    update: XOR<WebhookEventUpdateWithoutInstagramAccountInput, WebhookEventUncheckedUpdateWithoutInstagramAccountInput>
    create: XOR<WebhookEventCreateWithoutInstagramAccountInput, WebhookEventUncheckedCreateWithoutInstagramAccountInput>
  }

  export type WebhookEventUpdateWithWhereUniqueWithoutInstagramAccountInput = {
    where: WebhookEventWhereUniqueInput
    data: XOR<WebhookEventUpdateWithoutInstagramAccountInput, WebhookEventUncheckedUpdateWithoutInstagramAccountInput>
  }

  export type WebhookEventUpdateManyWithWhereWithoutInstagramAccountInput = {
    where: WebhookEventScalarWhereInput
    data: XOR<WebhookEventUpdateManyMutationInput, WebhookEventUncheckedUpdateManyWithoutInstagramAccountInput>
  }

  export type WebhookEventScalarWhereInput = {
    AND?: WebhookEventScalarWhereInput | WebhookEventScalarWhereInput[]
    OR?: WebhookEventScalarWhereInput[]
    NOT?: WebhookEventScalarWhereInput | WebhookEventScalarWhereInput[]
    id?: StringFilter<"WebhookEvent"> | string
    instagramAccountId?: StringNullableFilter<"WebhookEvent"> | string | null
    eventType?: EnumWebhookEventTypeFilter<"WebhookEvent"> | $Enums.WebhookEventType
    externalAccountId?: StringFilter<"WebhookEvent"> | string
    externalEventId?: StringFilter<"WebhookEvent"> | string
    payloadVersion?: IntFilter<"WebhookEvent"> | number
    normalizedPayload?: JsonFilter<"WebhookEvent">
    status?: EnumWebhookEventStatusFilter<"WebhookEvent"> | $Enums.WebhookEventStatus
    deliveryCount?: IntFilter<"WebhookEvent"> | number
    attemptCount?: IntFilter<"WebhookEvent"> | number
    receivedAt?: DateTimeFilter<"WebhookEvent"> | Date | string
    lastReceivedAt?: DateTimeFilter<"WebhookEvent"> | Date | string
    processingStartedAt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    processedAt?: DateTimeNullableFilter<"WebhookEvent"> | Date | string | null
    lastErrorCode?: StringNullableFilter<"WebhookEvent"> | string | null
    lastErrorMessage?: StringNullableFilter<"WebhookEvent"> | string | null
  }

  export type ExecutionLogUpsertWithWhereUniqueWithoutInstagramAccountInput = {
    where: ExecutionLogWhereUniqueInput
    update: XOR<ExecutionLogUpdateWithoutInstagramAccountInput, ExecutionLogUncheckedUpdateWithoutInstagramAccountInput>
    create: XOR<ExecutionLogCreateWithoutInstagramAccountInput, ExecutionLogUncheckedCreateWithoutInstagramAccountInput>
  }

  export type ExecutionLogUpdateWithWhereUniqueWithoutInstagramAccountInput = {
    where: ExecutionLogWhereUniqueInput
    data: XOR<ExecutionLogUpdateWithoutInstagramAccountInput, ExecutionLogUncheckedUpdateWithoutInstagramAccountInput>
  }

  export type ExecutionLogUpdateManyWithWhereWithoutInstagramAccountInput = {
    where: ExecutionLogScalarWhereInput
    data: XOR<ExecutionLogUpdateManyMutationInput, ExecutionLogUncheckedUpdateManyWithoutInstagramAccountInput>
  }

  export type ExecutionLogScalarWhereInput = {
    AND?: ExecutionLogScalarWhereInput | ExecutionLogScalarWhereInput[]
    OR?: ExecutionLogScalarWhereInput[]
    NOT?: ExecutionLogScalarWhereInput | ExecutionLogScalarWhereInput[]
    id?: StringFilter<"ExecutionLog"> | string
    webhookEventId?: StringFilter<"ExecutionLog"> | string
    instagramAccountId?: StringFilter<"ExecutionLog"> | string
    automationRuleId?: StringNullableFilter<"ExecutionLog"> | string | null
    defaultReplyConfigId?: StringNullableFilter<"ExecutionLog"> | string | null
    externalRecipientId?: StringFilter<"ExecutionLog"> | string
    status?: EnumExecutionStatusFilter<"ExecutionLog"> | $Enums.ExecutionStatus
    metaMessageId?: StringNullableFilter<"ExecutionLog"> | string | null
    attemptCount?: IntFilter<"ExecutionLog"> | number
    errorCode?: StringNullableFilter<"ExecutionLog"> | string | null
    errorMessage?: StringNullableFilter<"ExecutionLog"> | string | null
    startedAt?: DateTimeFilter<"ExecutionLog"> | Date | string
    completedAt?: DateTimeNullableFilter<"ExecutionLog"> | Date | string | null
    durationMs?: IntNullableFilter<"ExecutionLog"> | number | null
  }

  export type InstagramAccountCreateWithoutAutomationRulesInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutInstagramAccountsInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountUncheckedCreateWithoutAutomationRulesInput = {
    id?: string
    userId: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    defaultReplyConfig?: DefaultReplyConfigUncheckedCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventUncheckedCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountCreateOrConnectWithoutAutomationRulesInput = {
    where: InstagramAccountWhereUniqueInput
    create: XOR<InstagramAccountCreateWithoutAutomationRulesInput, InstagramAccountUncheckedCreateWithoutAutomationRulesInput>
  }

  export type ExecutionLogCreateWithoutAutomationRuleInput = {
    id?: string
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
    webhookEvent: WebhookEventCreateNestedOneWithoutExecutionLogInput
    instagramAccount: InstagramAccountCreateNestedOneWithoutExecutionLogsInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutExecutionLogsInput
  }

  export type ExecutionLogUncheckedCreateWithoutAutomationRuleInput = {
    id?: string
    webhookEventId: string
    instagramAccountId: string
    defaultReplyConfigId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type ExecutionLogCreateOrConnectWithoutAutomationRuleInput = {
    where: ExecutionLogWhereUniqueInput
    create: XOR<ExecutionLogCreateWithoutAutomationRuleInput, ExecutionLogUncheckedCreateWithoutAutomationRuleInput>
  }

  export type ExecutionLogCreateManyAutomationRuleInputEnvelope = {
    data: ExecutionLogCreateManyAutomationRuleInput | ExecutionLogCreateManyAutomationRuleInput[]
    skipDuplicates?: boolean
  }

  export type InstagramAccountUpsertWithoutAutomationRulesInput = {
    update: XOR<InstagramAccountUpdateWithoutAutomationRulesInput, InstagramAccountUncheckedUpdateWithoutAutomationRulesInput>
    create: XOR<InstagramAccountCreateWithoutAutomationRulesInput, InstagramAccountUncheckedCreateWithoutAutomationRulesInput>
    where?: InstagramAccountWhereInput
  }

  export type InstagramAccountUpdateToOneWithWhereWithoutAutomationRulesInput = {
    where?: InstagramAccountWhereInput
    data: XOR<InstagramAccountUpdateWithoutAutomationRulesInput, InstagramAccountUncheckedUpdateWithoutAutomationRulesInput>
  }

  export type InstagramAccountUpdateWithoutAutomationRulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutInstagramAccountsNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountUncheckedUpdateWithoutAutomationRulesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    defaultReplyConfig?: DefaultReplyConfigUncheckedUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUncheckedUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutInstagramAccountNestedInput
  }

  export type ExecutionLogUpsertWithWhereUniqueWithoutAutomationRuleInput = {
    where: ExecutionLogWhereUniqueInput
    update: XOR<ExecutionLogUpdateWithoutAutomationRuleInput, ExecutionLogUncheckedUpdateWithoutAutomationRuleInput>
    create: XOR<ExecutionLogCreateWithoutAutomationRuleInput, ExecutionLogUncheckedCreateWithoutAutomationRuleInput>
  }

  export type ExecutionLogUpdateWithWhereUniqueWithoutAutomationRuleInput = {
    where: ExecutionLogWhereUniqueInput
    data: XOR<ExecutionLogUpdateWithoutAutomationRuleInput, ExecutionLogUncheckedUpdateWithoutAutomationRuleInput>
  }

  export type ExecutionLogUpdateManyWithWhereWithoutAutomationRuleInput = {
    where: ExecutionLogScalarWhereInput
    data: XOR<ExecutionLogUpdateManyMutationInput, ExecutionLogUncheckedUpdateManyWithoutAutomationRuleInput>
  }

  export type InstagramAccountCreateWithoutDefaultReplyConfigInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutInstagramAccountsInput
    automationRules?: AutomationRuleCreateNestedManyWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountUncheckedCreateWithoutDefaultReplyConfigInput = {
    id?: string
    userId: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    automationRules?: AutomationRuleUncheckedCreateNestedManyWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventUncheckedCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountCreateOrConnectWithoutDefaultReplyConfigInput = {
    where: InstagramAccountWhereUniqueInput
    create: XOR<InstagramAccountCreateWithoutDefaultReplyConfigInput, InstagramAccountUncheckedCreateWithoutDefaultReplyConfigInput>
  }

  export type ExecutionLogCreateWithoutDefaultReplyConfigInput = {
    id?: string
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
    webhookEvent: WebhookEventCreateNestedOneWithoutExecutionLogInput
    instagramAccount: InstagramAccountCreateNestedOneWithoutExecutionLogsInput
    automationRule?: AutomationRuleCreateNestedOneWithoutExecutionLogsInput
  }

  export type ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput = {
    id?: string
    webhookEventId: string
    instagramAccountId: string
    automationRuleId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type ExecutionLogCreateOrConnectWithoutDefaultReplyConfigInput = {
    where: ExecutionLogWhereUniqueInput
    create: XOR<ExecutionLogCreateWithoutDefaultReplyConfigInput, ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput>
  }

  export type ExecutionLogCreateManyDefaultReplyConfigInputEnvelope = {
    data: ExecutionLogCreateManyDefaultReplyConfigInput | ExecutionLogCreateManyDefaultReplyConfigInput[]
    skipDuplicates?: boolean
  }

  export type InstagramAccountUpsertWithoutDefaultReplyConfigInput = {
    update: XOR<InstagramAccountUpdateWithoutDefaultReplyConfigInput, InstagramAccountUncheckedUpdateWithoutDefaultReplyConfigInput>
    create: XOR<InstagramAccountCreateWithoutDefaultReplyConfigInput, InstagramAccountUncheckedCreateWithoutDefaultReplyConfigInput>
    where?: InstagramAccountWhereInput
  }

  export type InstagramAccountUpdateToOneWithWhereWithoutDefaultReplyConfigInput = {
    where?: InstagramAccountWhereInput
    data: XOR<InstagramAccountUpdateWithoutDefaultReplyConfigInput, InstagramAccountUncheckedUpdateWithoutDefaultReplyConfigInput>
  }

  export type InstagramAccountUpdateWithoutDefaultReplyConfigInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutInstagramAccountsNestedInput
    automationRules?: AutomationRuleUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountUncheckedUpdateWithoutDefaultReplyConfigInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    automationRules?: AutomationRuleUncheckedUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUncheckedUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutInstagramAccountNestedInput
  }

  export type ExecutionLogUpsertWithWhereUniqueWithoutDefaultReplyConfigInput = {
    where: ExecutionLogWhereUniqueInput
    update: XOR<ExecutionLogUpdateWithoutDefaultReplyConfigInput, ExecutionLogUncheckedUpdateWithoutDefaultReplyConfigInput>
    create: XOR<ExecutionLogCreateWithoutDefaultReplyConfigInput, ExecutionLogUncheckedCreateWithoutDefaultReplyConfigInput>
  }

  export type ExecutionLogUpdateWithWhereUniqueWithoutDefaultReplyConfigInput = {
    where: ExecutionLogWhereUniqueInput
    data: XOR<ExecutionLogUpdateWithoutDefaultReplyConfigInput, ExecutionLogUncheckedUpdateWithoutDefaultReplyConfigInput>
  }

  export type ExecutionLogUpdateManyWithWhereWithoutDefaultReplyConfigInput = {
    where: ExecutionLogScalarWhereInput
    data: XOR<ExecutionLogUpdateManyMutationInput, ExecutionLogUncheckedUpdateManyWithoutDefaultReplyConfigInput>
  }

  export type InstagramAccountCreateWithoutDefaultReplyStatesInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutInstagramAccountsInput
    automationRules?: AutomationRuleCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutInstagramAccountInput
    webhookEvents?: WebhookEventCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountUncheckedCreateWithoutDefaultReplyStatesInput = {
    id?: string
    userId: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    automationRules?: AutomationRuleUncheckedCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedCreateNestedOneWithoutInstagramAccountInput
    webhookEvents?: WebhookEventUncheckedCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountCreateOrConnectWithoutDefaultReplyStatesInput = {
    where: InstagramAccountWhereUniqueInput
    create: XOR<InstagramAccountCreateWithoutDefaultReplyStatesInput, InstagramAccountUncheckedCreateWithoutDefaultReplyStatesInput>
  }

  export type InstagramAccountUpsertWithoutDefaultReplyStatesInput = {
    update: XOR<InstagramAccountUpdateWithoutDefaultReplyStatesInput, InstagramAccountUncheckedUpdateWithoutDefaultReplyStatesInput>
    create: XOR<InstagramAccountCreateWithoutDefaultReplyStatesInput, InstagramAccountUncheckedCreateWithoutDefaultReplyStatesInput>
    where?: InstagramAccountWhereInput
  }

  export type InstagramAccountUpdateToOneWithWhereWithoutDefaultReplyStatesInput = {
    where?: InstagramAccountWhereInput
    data: XOR<InstagramAccountUpdateWithoutDefaultReplyStatesInput, InstagramAccountUncheckedUpdateWithoutDefaultReplyStatesInput>
  }

  export type InstagramAccountUpdateWithoutDefaultReplyStatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutInstagramAccountsNestedInput
    automationRules?: AutomationRuleUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountUncheckedUpdateWithoutDefaultReplyStatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    automationRules?: AutomationRuleUncheckedUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedUpdateOneWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUncheckedUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountCreateWithoutWebhookEventsInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutInstagramAccountsInput
    automationRules?: AutomationRuleCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountUncheckedCreateWithoutWebhookEventsInput = {
    id?: string
    userId: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    automationRules?: AutomationRuleUncheckedCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedCreateNestedManyWithoutInstagramAccountInput
    executionLogs?: ExecutionLogUncheckedCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountCreateOrConnectWithoutWebhookEventsInput = {
    where: InstagramAccountWhereUniqueInput
    create: XOR<InstagramAccountCreateWithoutWebhookEventsInput, InstagramAccountUncheckedCreateWithoutWebhookEventsInput>
  }

  export type ExecutionLogCreateWithoutWebhookEventInput = {
    id?: string
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
    instagramAccount: InstagramAccountCreateNestedOneWithoutExecutionLogsInput
    automationRule?: AutomationRuleCreateNestedOneWithoutExecutionLogsInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutExecutionLogsInput
  }

  export type ExecutionLogUncheckedCreateWithoutWebhookEventInput = {
    id?: string
    instagramAccountId: string
    automationRuleId?: string | null
    defaultReplyConfigId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type ExecutionLogCreateOrConnectWithoutWebhookEventInput = {
    where: ExecutionLogWhereUniqueInput
    create: XOR<ExecutionLogCreateWithoutWebhookEventInput, ExecutionLogUncheckedCreateWithoutWebhookEventInput>
  }

  export type InstagramAccountUpsertWithoutWebhookEventsInput = {
    update: XOR<InstagramAccountUpdateWithoutWebhookEventsInput, InstagramAccountUncheckedUpdateWithoutWebhookEventsInput>
    create: XOR<InstagramAccountCreateWithoutWebhookEventsInput, InstagramAccountUncheckedCreateWithoutWebhookEventsInput>
    where?: InstagramAccountWhereInput
  }

  export type InstagramAccountUpdateToOneWithWhereWithoutWebhookEventsInput = {
    where?: InstagramAccountWhereInput
    data: XOR<InstagramAccountUpdateWithoutWebhookEventsInput, InstagramAccountUncheckedUpdateWithoutWebhookEventsInput>
  }

  export type InstagramAccountUpdateWithoutWebhookEventsInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutInstagramAccountsNestedInput
    automationRules?: AutomationRuleUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountUncheckedUpdateWithoutWebhookEventsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    automationRules?: AutomationRuleUncheckedUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutInstagramAccountNestedInput
  }

  export type ExecutionLogUpsertWithoutWebhookEventInput = {
    update: XOR<ExecutionLogUpdateWithoutWebhookEventInput, ExecutionLogUncheckedUpdateWithoutWebhookEventInput>
    create: XOR<ExecutionLogCreateWithoutWebhookEventInput, ExecutionLogUncheckedCreateWithoutWebhookEventInput>
    where?: ExecutionLogWhereInput
  }

  export type ExecutionLogUpdateToOneWithWhereWithoutWebhookEventInput = {
    where?: ExecutionLogWhereInput
    data: XOR<ExecutionLogUpdateWithoutWebhookEventInput, ExecutionLogUncheckedUpdateWithoutWebhookEventInput>
  }

  export type ExecutionLogUpdateWithoutWebhookEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutExecutionLogsNestedInput
    automationRule?: AutomationRuleUpdateOneWithoutExecutionLogsNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutExecutionLogsNestedInput
  }

  export type ExecutionLogUncheckedUpdateWithoutWebhookEventInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    automationRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    defaultReplyConfigId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type WebhookEventCreateWithoutExecutionLogInput = {
    id?: string
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion?: number
    normalizedPayload: JsonNullValueInput | InputJsonValue
    status?: $Enums.WebhookEventStatus
    deliveryCount?: number
    attemptCount?: number
    receivedAt?: Date | string
    lastReceivedAt?: Date | string
    processingStartedAt?: Date | string | null
    processedAt?: Date | string | null
    lastErrorCode?: string | null
    lastErrorMessage?: string | null
    instagramAccount?: InstagramAccountCreateNestedOneWithoutWebhookEventsInput
  }

  export type WebhookEventUncheckedCreateWithoutExecutionLogInput = {
    id?: string
    instagramAccountId?: string | null
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion?: number
    normalizedPayload: JsonNullValueInput | InputJsonValue
    status?: $Enums.WebhookEventStatus
    deliveryCount?: number
    attemptCount?: number
    receivedAt?: Date | string
    lastReceivedAt?: Date | string
    processingStartedAt?: Date | string | null
    processedAt?: Date | string | null
    lastErrorCode?: string | null
    lastErrorMessage?: string | null
  }

  export type WebhookEventCreateOrConnectWithoutExecutionLogInput = {
    where: WebhookEventWhereUniqueInput
    create: XOR<WebhookEventCreateWithoutExecutionLogInput, WebhookEventUncheckedCreateWithoutExecutionLogInput>
  }

  export type InstagramAccountCreateWithoutExecutionLogsInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutInstagramAccountsInput
    automationRules?: AutomationRuleCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountUncheckedCreateWithoutExecutionLogsInput = {
    id?: string
    userId: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    automationRules?: AutomationRuleUncheckedCreateNestedManyWithoutInstagramAccountInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedCreateNestedOneWithoutInstagramAccountInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedCreateNestedManyWithoutInstagramAccountInput
    webhookEvents?: WebhookEventUncheckedCreateNestedManyWithoutInstagramAccountInput
  }

  export type InstagramAccountCreateOrConnectWithoutExecutionLogsInput = {
    where: InstagramAccountWhereUniqueInput
    create: XOR<InstagramAccountCreateWithoutExecutionLogsInput, InstagramAccountUncheckedCreateWithoutExecutionLogsInput>
  }

  export type AutomationRuleCreateWithoutExecutionLogsInput = {
    id?: string
    triggerType: $Enums.RuleTriggerType
    postId?: string | null
    keyword?: string | null
    keywordNormalized?: string | null
    replyMessage: string
    linkUrl?: string | null
    status?: $Enums.RuleStatus
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccount: InstagramAccountCreateNestedOneWithoutAutomationRulesInput
  }

  export type AutomationRuleUncheckedCreateWithoutExecutionLogsInput = {
    id?: string
    instagramAccountId: string
    triggerType: $Enums.RuleTriggerType
    postId?: string | null
    keyword?: string | null
    keywordNormalized?: string | null
    replyMessage: string
    linkUrl?: string | null
    status?: $Enums.RuleStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AutomationRuleCreateOrConnectWithoutExecutionLogsInput = {
    where: AutomationRuleWhereUniqueInput
    create: XOR<AutomationRuleCreateWithoutExecutionLogsInput, AutomationRuleUncheckedCreateWithoutExecutionLogsInput>
  }

  export type DefaultReplyConfigCreateWithoutExecutionLogsInput = {
    id?: string
    enabled?: boolean
    replyMessage: string
    linkUrl?: string | null
    cooldownSeconds?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    instagramAccount: InstagramAccountCreateNestedOneWithoutDefaultReplyConfigInput
  }

  export type DefaultReplyConfigUncheckedCreateWithoutExecutionLogsInput = {
    id?: string
    instagramAccountId: string
    enabled?: boolean
    replyMessage: string
    linkUrl?: string | null
    cooldownSeconds?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DefaultReplyConfigCreateOrConnectWithoutExecutionLogsInput = {
    where: DefaultReplyConfigWhereUniqueInput
    create: XOR<DefaultReplyConfigCreateWithoutExecutionLogsInput, DefaultReplyConfigUncheckedCreateWithoutExecutionLogsInput>
  }

  export type WebhookEventUpsertWithoutExecutionLogInput = {
    update: XOR<WebhookEventUpdateWithoutExecutionLogInput, WebhookEventUncheckedUpdateWithoutExecutionLogInput>
    create: XOR<WebhookEventCreateWithoutExecutionLogInput, WebhookEventUncheckedCreateWithoutExecutionLogInput>
    where?: WebhookEventWhereInput
  }

  export type WebhookEventUpdateToOneWithWhereWithoutExecutionLogInput = {
    where?: WebhookEventWhereInput
    data: XOR<WebhookEventUpdateWithoutExecutionLogInput, WebhookEventUncheckedUpdateWithoutExecutionLogInput>
  }

  export type WebhookEventUpdateWithoutExecutionLogInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    instagramAccount?: InstagramAccountUpdateOneWithoutWebhookEventsNestedInput
  }

  export type WebhookEventUncheckedUpdateWithoutExecutionLogInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type InstagramAccountUpsertWithoutExecutionLogsInput = {
    update: XOR<InstagramAccountUpdateWithoutExecutionLogsInput, InstagramAccountUncheckedUpdateWithoutExecutionLogsInput>
    create: XOR<InstagramAccountCreateWithoutExecutionLogsInput, InstagramAccountUncheckedCreateWithoutExecutionLogsInput>
    where?: InstagramAccountWhereInput
  }

  export type InstagramAccountUpdateToOneWithWhereWithoutExecutionLogsInput = {
    where?: InstagramAccountWhereInput
    data: XOR<InstagramAccountUpdateWithoutExecutionLogsInput, InstagramAccountUncheckedUpdateWithoutExecutionLogsInput>
  }

  export type InstagramAccountUpdateWithoutExecutionLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutInstagramAccountsNestedInput
    automationRules?: AutomationRuleUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountUncheckedUpdateWithoutExecutionLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    automationRules?: AutomationRuleUncheckedUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUncheckedUpdateManyWithoutInstagramAccountNestedInput
  }

  export type AutomationRuleUpsertWithoutExecutionLogsInput = {
    update: XOR<AutomationRuleUpdateWithoutExecutionLogsInput, AutomationRuleUncheckedUpdateWithoutExecutionLogsInput>
    create: XOR<AutomationRuleCreateWithoutExecutionLogsInput, AutomationRuleUncheckedCreateWithoutExecutionLogsInput>
    where?: AutomationRuleWhereInput
  }

  export type AutomationRuleUpdateToOneWithWhereWithoutExecutionLogsInput = {
    where?: AutomationRuleWhereInput
    data: XOR<AutomationRuleUpdateWithoutExecutionLogsInput, AutomationRuleUncheckedUpdateWithoutExecutionLogsInput>
  }

  export type AutomationRuleUpdateWithoutExecutionLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutAutomationRulesNestedInput
  }

  export type AutomationRuleUncheckedUpdateWithoutExecutionLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyConfigUpsertWithoutExecutionLogsInput = {
    update: XOR<DefaultReplyConfigUpdateWithoutExecutionLogsInput, DefaultReplyConfigUncheckedUpdateWithoutExecutionLogsInput>
    create: XOR<DefaultReplyConfigCreateWithoutExecutionLogsInput, DefaultReplyConfigUncheckedCreateWithoutExecutionLogsInput>
    where?: DefaultReplyConfigWhereInput
  }

  export type DefaultReplyConfigUpdateToOneWithWhereWithoutExecutionLogsInput = {
    where?: DefaultReplyConfigWhereInput
    data: XOR<DefaultReplyConfigUpdateWithoutExecutionLogsInput, DefaultReplyConfigUncheckedUpdateWithoutExecutionLogsInput>
  }

  export type DefaultReplyConfigUpdateWithoutExecutionLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    cooldownSeconds?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutDefaultReplyConfigNestedInput
  }

  export type DefaultReplyConfigUncheckedUpdateWithoutExecutionLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    enabled?: BoolFieldUpdateOperationsInput | boolean
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    cooldownSeconds?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramAccountCreateManyUserInput = {
    id?: string
    instagramUserId: string
    instagramWebhookUserId?: string | null
    username: string
    tokenCiphertext?: string | null
    tokenIv?: string | null
    tokenAuthTag?: string | null
    tokenKeyVersion?: number | null
    tokenExpiresAt?: Date | string | null
    tokenScopes?: InstagramAccountCreatetokenScopesInput | string[]
    connectionStatus?: $Enums.InstagramConnectionStatus
    connectedAt?: Date | string
    lastValidatedAt?: Date | string | null
    disconnectedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InstagramOAuthStateCreateManyUserInput = {
    id?: string
    stateHash: string
    returnRoute: string
    accountId?: string | null
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InstagramAccountUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    automationRules?: AutomationRuleUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    automationRules?: AutomationRuleUncheckedUpdateManyWithoutInstagramAccountNestedInput
    defaultReplyConfig?: DefaultReplyConfigUncheckedUpdateOneWithoutInstagramAccountNestedInput
    defaultReplyStates?: DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountNestedInput
    webhookEvents?: WebhookEventUncheckedUpdateManyWithoutInstagramAccountNestedInput
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutInstagramAccountNestedInput
  }

  export type InstagramAccountUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    instagramUserId?: StringFieldUpdateOperationsInput | string
    instagramWebhookUserId?: NullableStringFieldUpdateOperationsInput | string | null
    username?: StringFieldUpdateOperationsInput | string
    tokenCiphertext?: NullableStringFieldUpdateOperationsInput | string | null
    tokenIv?: NullableStringFieldUpdateOperationsInput | string | null
    tokenAuthTag?: NullableStringFieldUpdateOperationsInput | string | null
    tokenKeyVersion?: NullableIntFieldUpdateOperationsInput | number | null
    tokenExpiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    tokenScopes?: InstagramAccountUpdatetokenScopesInput | string[]
    connectionStatus?: EnumInstagramConnectionStatusFieldUpdateOperationsInput | $Enums.InstagramConnectionStatus
    connectedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastValidatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    disconnectedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramOAuthStateUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    returnRoute?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramOAuthStateUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    returnRoute?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InstagramOAuthStateUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    returnRoute?: StringFieldUpdateOperationsInput | string
    accountId?: NullableStringFieldUpdateOperationsInput | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AutomationRuleCreateManyInstagramAccountInput = {
    id?: string
    triggerType: $Enums.RuleTriggerType
    postId?: string | null
    keyword?: string | null
    keywordNormalized?: string | null
    replyMessage: string
    linkUrl?: string | null
    status?: $Enums.RuleStatus
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DefaultReplyRecipientStateCreateManyInstagramAccountInput = {
    id?: string
    externalRecipientId: string
    blockedUntil?: Date | string | null
    lastAttemptAt?: Date | string | null
    lastSentAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WebhookEventCreateManyInstagramAccountInput = {
    id?: string
    eventType: $Enums.WebhookEventType
    externalAccountId: string
    externalEventId: string
    payloadVersion?: number
    normalizedPayload: JsonNullValueInput | InputJsonValue
    status?: $Enums.WebhookEventStatus
    deliveryCount?: number
    attemptCount?: number
    receivedAt?: Date | string
    lastReceivedAt?: Date | string
    processingStartedAt?: Date | string | null
    processedAt?: Date | string | null
    lastErrorCode?: string | null
    lastErrorMessage?: string | null
  }

  export type ExecutionLogCreateManyInstagramAccountInput = {
    id?: string
    webhookEventId: string
    automationRuleId?: string | null
    defaultReplyConfigId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type AutomationRuleUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    executionLogs?: ExecutionLogUpdateManyWithoutAutomationRuleNestedInput
  }

  export type AutomationRuleUncheckedUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    executionLogs?: ExecutionLogUncheckedUpdateManyWithoutAutomationRuleNestedInput
  }

  export type AutomationRuleUncheckedUpdateManyWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    triggerType?: EnumRuleTriggerTypeFieldUpdateOperationsInput | $Enums.RuleTriggerType
    postId?: NullableStringFieldUpdateOperationsInput | string | null
    keyword?: NullableStringFieldUpdateOperationsInput | string | null
    keywordNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    replyMessage?: StringFieldUpdateOperationsInput | string
    linkUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumRuleStatusFieldUpdateOperationsInput | $Enums.RuleStatus
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyRecipientStateUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    blockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyRecipientStateUncheckedUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    blockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DefaultReplyRecipientStateUncheckedUpdateManyWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    blockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastAttemptAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastSentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WebhookEventUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    executionLog?: ExecutionLogUpdateOneWithoutWebhookEventNestedInput
  }

  export type WebhookEventUncheckedUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    executionLog?: ExecutionLogUncheckedUpdateOneWithoutWebhookEventNestedInput
  }

  export type WebhookEventUncheckedUpdateManyWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: EnumWebhookEventTypeFieldUpdateOperationsInput | $Enums.WebhookEventType
    externalAccountId?: StringFieldUpdateOperationsInput | string
    externalEventId?: StringFieldUpdateOperationsInput | string
    payloadVersion?: IntFieldUpdateOperationsInput | number
    normalizedPayload?: JsonNullValueInput | InputJsonValue
    status?: EnumWebhookEventStatusFieldUpdateOperationsInput | $Enums.WebhookEventStatus
    deliveryCount?: IntFieldUpdateOperationsInput | number
    attemptCount?: IntFieldUpdateOperationsInput | number
    receivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    lastReceivedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    processingStartedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    processedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastErrorCode?: NullableStringFieldUpdateOperationsInput | string | null
    lastErrorMessage?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ExecutionLogUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
    webhookEvent?: WebhookEventUpdateOneRequiredWithoutExecutionLogNestedInput
    automationRule?: AutomationRuleUpdateOneWithoutExecutionLogsNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutExecutionLogsNestedInput
  }

  export type ExecutionLogUncheckedUpdateWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookEventId?: StringFieldUpdateOperationsInput | string
    automationRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    defaultReplyConfigId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ExecutionLogUncheckedUpdateManyWithoutInstagramAccountInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookEventId?: StringFieldUpdateOperationsInput | string
    automationRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    defaultReplyConfigId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ExecutionLogCreateManyAutomationRuleInput = {
    id?: string
    webhookEventId: string
    instagramAccountId: string
    defaultReplyConfigId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type ExecutionLogUpdateWithoutAutomationRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
    webhookEvent?: WebhookEventUpdateOneRequiredWithoutExecutionLogNestedInput
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutExecutionLogsNestedInput
    defaultReplyConfig?: DefaultReplyConfigUpdateOneWithoutExecutionLogsNestedInput
  }

  export type ExecutionLogUncheckedUpdateWithoutAutomationRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookEventId?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    defaultReplyConfigId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ExecutionLogUncheckedUpdateManyWithoutAutomationRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookEventId?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    defaultReplyConfigId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ExecutionLogCreateManyDefaultReplyConfigInput = {
    id?: string
    webhookEventId: string
    instagramAccountId: string
    automationRuleId?: string | null
    externalRecipientId: string
    status: $Enums.ExecutionStatus
    metaMessageId?: string | null
    attemptCount?: number
    errorCode?: string | null
    errorMessage?: string | null
    startedAt?: Date | string
    completedAt?: Date | string | null
    durationMs?: number | null
  }

  export type ExecutionLogUpdateWithoutDefaultReplyConfigInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
    webhookEvent?: WebhookEventUpdateOneRequiredWithoutExecutionLogNestedInput
    instagramAccount?: InstagramAccountUpdateOneRequiredWithoutExecutionLogsNestedInput
    automationRule?: AutomationRuleUpdateOneWithoutExecutionLogsNestedInput
  }

  export type ExecutionLogUncheckedUpdateWithoutDefaultReplyConfigInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookEventId?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    automationRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type ExecutionLogUncheckedUpdateManyWithoutDefaultReplyConfigInput = {
    id?: StringFieldUpdateOperationsInput | string
    webhookEventId?: StringFieldUpdateOperationsInput | string
    instagramAccountId?: StringFieldUpdateOperationsInput | string
    automationRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    externalRecipientId?: StringFieldUpdateOperationsInput | string
    status?: EnumExecutionStatusFieldUpdateOperationsInput | $Enums.ExecutionStatus
    metaMessageId?: NullableStringFieldUpdateOperationsInput | string | null
    attemptCount?: IntFieldUpdateOperationsInput | number
    errorCode?: NullableStringFieldUpdateOperationsInput | string | null
    errorMessage?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    durationMs?: NullableIntFieldUpdateOperationsInput | number | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}