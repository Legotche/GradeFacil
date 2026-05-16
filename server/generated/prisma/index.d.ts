
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Materia
 * 
 */
export type Materia = $Result.DefaultSelection<Prisma.$MateriaPayload>
/**
 * Model Equivalente
 * 
 */
export type Equivalente = $Result.DefaultSelection<Prisma.$EquivalentePayload>
/**
 * Model Curso
 * 
 */
export type Curso = $Result.DefaultSelection<Prisma.$CursoPayload>
/**
 * Model Instancia
 * 
 */
export type Instancia = $Result.DefaultSelection<Prisma.$InstanciaPayload>
/**
 * Model Horario
 * 
 */
export type Horario = $Result.DefaultSelection<Prisma.$HorarioPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Materias
 * const materias = await prisma.materia.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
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
   * const prisma = new PrismaClient()
   * // Fetch zero or more Materias
   * const materias = await prisma.materia.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.materia`: Exposes CRUD operations for the **Materia** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Materias
    * const materias = await prisma.materia.findMany()
    * ```
    */
  get materia(): Prisma.MateriaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.equivalente`: Exposes CRUD operations for the **Equivalente** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Equivalentes
    * const equivalentes = await prisma.equivalente.findMany()
    * ```
    */
  get equivalente(): Prisma.EquivalenteDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.curso`: Exposes CRUD operations for the **Curso** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Cursos
    * const cursos = await prisma.curso.findMany()
    * ```
    */
  get curso(): Prisma.CursoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.instancia`: Exposes CRUD operations for the **Instancia** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Instancias
    * const instancias = await prisma.instancia.findMany()
    * ```
    */
  get instancia(): Prisma.InstanciaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.horario`: Exposes CRUD operations for the **Horario** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Horarios
    * const horarios = await prisma.horario.findMany()
    * ```
    */
  get horario(): Prisma.HorarioDelegate<ExtArgs, ClientOptions>;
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
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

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
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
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
      (Without<T, U> & U) | (Without<U, T> & T)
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
    Materia: 'Materia',
    Equivalente: 'Equivalente',
    Curso: 'Curso',
    Instancia: 'Instancia',
    Horario: 'Horario'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "materia" | "equivalente" | "curso" | "instancia" | "horario"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Materia: {
        payload: Prisma.$MateriaPayload<ExtArgs>
        fields: Prisma.MateriaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MateriaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MateriaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>
          }
          findFirst: {
            args: Prisma.MateriaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MateriaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>
          }
          findMany: {
            args: Prisma.MateriaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>[]
          }
          create: {
            args: Prisma.MateriaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>
          }
          createMany: {
            args: Prisma.MateriaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MateriaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>[]
          }
          delete: {
            args: Prisma.MateriaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>
          }
          update: {
            args: Prisma.MateriaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>
          }
          deleteMany: {
            args: Prisma.MateriaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MateriaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MateriaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>[]
          }
          upsert: {
            args: Prisma.MateriaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MateriaPayload>
          }
          aggregate: {
            args: Prisma.MateriaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMateria>
          }
          groupBy: {
            args: Prisma.MateriaGroupByArgs<ExtArgs>
            result: $Utils.Optional<MateriaGroupByOutputType>[]
          }
          count: {
            args: Prisma.MateriaCountArgs<ExtArgs>
            result: $Utils.Optional<MateriaCountAggregateOutputType> | number
          }
        }
      }
      Equivalente: {
        payload: Prisma.$EquivalentePayload<ExtArgs>
        fields: Prisma.EquivalenteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EquivalenteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EquivalenteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>
          }
          findFirst: {
            args: Prisma.EquivalenteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EquivalenteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>
          }
          findMany: {
            args: Prisma.EquivalenteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>[]
          }
          create: {
            args: Prisma.EquivalenteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>
          }
          createMany: {
            args: Prisma.EquivalenteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EquivalenteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>[]
          }
          delete: {
            args: Prisma.EquivalenteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>
          }
          update: {
            args: Prisma.EquivalenteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>
          }
          deleteMany: {
            args: Prisma.EquivalenteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EquivalenteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EquivalenteUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>[]
          }
          upsert: {
            args: Prisma.EquivalenteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EquivalentePayload>
          }
          aggregate: {
            args: Prisma.EquivalenteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEquivalente>
          }
          groupBy: {
            args: Prisma.EquivalenteGroupByArgs<ExtArgs>
            result: $Utils.Optional<EquivalenteGroupByOutputType>[]
          }
          count: {
            args: Prisma.EquivalenteCountArgs<ExtArgs>
            result: $Utils.Optional<EquivalenteCountAggregateOutputType> | number
          }
        }
      }
      Curso: {
        payload: Prisma.$CursoPayload<ExtArgs>
        fields: Prisma.CursoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CursoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CursoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          findFirst: {
            args: Prisma.CursoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CursoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          findMany: {
            args: Prisma.CursoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>[]
          }
          create: {
            args: Prisma.CursoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          createMany: {
            args: Prisma.CursoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CursoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>[]
          }
          delete: {
            args: Prisma.CursoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          update: {
            args: Prisma.CursoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          deleteMany: {
            args: Prisma.CursoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CursoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CursoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>[]
          }
          upsert: {
            args: Prisma.CursoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          aggregate: {
            args: Prisma.CursoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCurso>
          }
          groupBy: {
            args: Prisma.CursoGroupByArgs<ExtArgs>
            result: $Utils.Optional<CursoGroupByOutputType>[]
          }
          count: {
            args: Prisma.CursoCountArgs<ExtArgs>
            result: $Utils.Optional<CursoCountAggregateOutputType> | number
          }
        }
      }
      Instancia: {
        payload: Prisma.$InstanciaPayload<ExtArgs>
        fields: Prisma.InstanciaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InstanciaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InstanciaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>
          }
          findFirst: {
            args: Prisma.InstanciaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InstanciaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>
          }
          findMany: {
            args: Prisma.InstanciaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>[]
          }
          create: {
            args: Prisma.InstanciaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>
          }
          createMany: {
            args: Prisma.InstanciaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InstanciaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>[]
          }
          delete: {
            args: Prisma.InstanciaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>
          }
          update: {
            args: Prisma.InstanciaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>
          }
          deleteMany: {
            args: Prisma.InstanciaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InstanciaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InstanciaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>[]
          }
          upsert: {
            args: Prisma.InstanciaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InstanciaPayload>
          }
          aggregate: {
            args: Prisma.InstanciaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInstancia>
          }
          groupBy: {
            args: Prisma.InstanciaGroupByArgs<ExtArgs>
            result: $Utils.Optional<InstanciaGroupByOutputType>[]
          }
          count: {
            args: Prisma.InstanciaCountArgs<ExtArgs>
            result: $Utils.Optional<InstanciaCountAggregateOutputType> | number
          }
        }
      }
      Horario: {
        payload: Prisma.$HorarioPayload<ExtArgs>
        fields: Prisma.HorarioFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HorarioFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HorarioFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>
          }
          findFirst: {
            args: Prisma.HorarioFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HorarioFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>
          }
          findMany: {
            args: Prisma.HorarioFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>[]
          }
          create: {
            args: Prisma.HorarioCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>
          }
          createMany: {
            args: Prisma.HorarioCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HorarioCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>[]
          }
          delete: {
            args: Prisma.HorarioDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>
          }
          update: {
            args: Prisma.HorarioUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>
          }
          deleteMany: {
            args: Prisma.HorarioDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HorarioUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HorarioUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>[]
          }
          upsert: {
            args: Prisma.HorarioUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HorarioPayload>
          }
          aggregate: {
            args: Prisma.HorarioAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHorario>
          }
          groupBy: {
            args: Prisma.HorarioGroupByArgs<ExtArgs>
            result: $Utils.Optional<HorarioGroupByOutputType>[]
          }
          count: {
            args: Prisma.HorarioCountArgs<ExtArgs>
            result: $Utils.Optional<HorarioCountAggregateOutputType> | number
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
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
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
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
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
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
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
  }
  export type GlobalOmitConfig = {
    materia?: MateriaOmit
    equivalente?: EquivalenteOmit
    curso?: CursoOmit
    instancia?: InstanciaOmit
    horario?: HorarioOmit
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
   * Count Type MateriaCountOutputType
   */

  export type MateriaCountOutputType = {
    equivalentes: number
    iquivalentesDe: number
    instancias: number
  }

  export type MateriaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equivalentes?: boolean | MateriaCountOutputTypeCountEquivalentesArgs
    iquivalentesDe?: boolean | MateriaCountOutputTypeCountIquivalentesDeArgs
    instancias?: boolean | MateriaCountOutputTypeCountInstanciasArgs
  }

  // Custom InputTypes
  /**
   * MateriaCountOutputType without action
   */
  export type MateriaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MateriaCountOutputType
     */
    select?: MateriaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MateriaCountOutputType without action
   */
  export type MateriaCountOutputTypeCountEquivalentesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EquivalenteWhereInput
  }

  /**
   * MateriaCountOutputType without action
   */
  export type MateriaCountOutputTypeCountIquivalentesDeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EquivalenteWhereInput
  }

  /**
   * MateriaCountOutputType without action
   */
  export type MateriaCountOutputTypeCountInstanciasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstanciaWhereInput
  }


  /**
   * Count Type CursoCountOutputType
   */

  export type CursoCountOutputType = {
    materias: number
  }

  export type CursoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materias?: boolean | CursoCountOutputTypeCountMateriasArgs
  }

  // Custom InputTypes
  /**
   * CursoCountOutputType without action
   */
  export type CursoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CursoCountOutputType
     */
    select?: CursoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CursoCountOutputType without action
   */
  export type CursoCountOutputTypeCountMateriasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MateriaWhereInput
  }


  /**
   * Count Type InstanciaCountOutputType
   */

  export type InstanciaCountOutputType = {
    horarios: number
  }

  export type InstanciaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    horarios?: boolean | InstanciaCountOutputTypeCountHorariosArgs
  }

  // Custom InputTypes
  /**
   * InstanciaCountOutputType without action
   */
  export type InstanciaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InstanciaCountOutputType
     */
    select?: InstanciaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InstanciaCountOutputType without action
   */
  export type InstanciaCountOutputTypeCountHorariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HorarioWhereInput
  }


  /**
   * Count Type HorarioCountOutputType
   */

  export type HorarioCountOutputType = {
    instancias: number
  }

  export type HorarioCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instancias?: boolean | HorarioCountOutputTypeCountInstanciasArgs
  }

  // Custom InputTypes
  /**
   * HorarioCountOutputType without action
   */
  export type HorarioCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HorarioCountOutputType
     */
    select?: HorarioCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HorarioCountOutputType without action
   */
  export type HorarioCountOutputTypeCountInstanciasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstanciaWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Materia
   */

  export type AggregateMateria = {
    _count: MateriaCountAggregateOutputType | null
    _avg: MateriaAvgAggregateOutputType | null
    _sum: MateriaSumAggregateOutputType | null
    _min: MateriaMinAggregateOutputType | null
    _max: MateriaMaxAggregateOutputType | null
  }

  export type MateriaAvgAggregateOutputType = {
    id: number | null
  }

  export type MateriaSumAggregateOutputType = {
    id: number | null
  }

  export type MateriaMinAggregateOutputType = {
    id: number | null
    nome: string | null
    codigo: string | null
    estrutura: string | null
    cursoCodigo: string | null
  }

  export type MateriaMaxAggregateOutputType = {
    id: number | null
    nome: string | null
    codigo: string | null
    estrutura: string | null
    cursoCodigo: string | null
  }

  export type MateriaCountAggregateOutputType = {
    id: number
    nome: number
    codigo: number
    estrutura: number
    cursoCodigo: number
    _all: number
  }


  export type MateriaAvgAggregateInputType = {
    id?: true
  }

  export type MateriaSumAggregateInputType = {
    id?: true
  }

  export type MateriaMinAggregateInputType = {
    id?: true
    nome?: true
    codigo?: true
    estrutura?: true
    cursoCodigo?: true
  }

  export type MateriaMaxAggregateInputType = {
    id?: true
    nome?: true
    codigo?: true
    estrutura?: true
    cursoCodigo?: true
  }

  export type MateriaCountAggregateInputType = {
    id?: true
    nome?: true
    codigo?: true
    estrutura?: true
    cursoCodigo?: true
    _all?: true
  }

  export type MateriaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Materia to aggregate.
     */
    where?: MateriaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Materias to fetch.
     */
    orderBy?: MateriaOrderByWithRelationInput | MateriaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MateriaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Materias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Materias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Materias
    **/
    _count?: true | MateriaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MateriaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MateriaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MateriaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MateriaMaxAggregateInputType
  }

  export type GetMateriaAggregateType<T extends MateriaAggregateArgs> = {
        [P in keyof T & keyof AggregateMateria]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMateria[P]>
      : GetScalarType<T[P], AggregateMateria[P]>
  }




  export type MateriaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MateriaWhereInput
    orderBy?: MateriaOrderByWithAggregationInput | MateriaOrderByWithAggregationInput[]
    by: MateriaScalarFieldEnum[] | MateriaScalarFieldEnum
    having?: MateriaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MateriaCountAggregateInputType | true
    _avg?: MateriaAvgAggregateInputType
    _sum?: MateriaSumAggregateInputType
    _min?: MateriaMinAggregateInputType
    _max?: MateriaMaxAggregateInputType
  }

  export type MateriaGroupByOutputType = {
    id: number
    nome: string
    codigo: string
    estrutura: string
    cursoCodigo: string
    _count: MateriaCountAggregateOutputType | null
    _avg: MateriaAvgAggregateOutputType | null
    _sum: MateriaSumAggregateOutputType | null
    _min: MateriaMinAggregateOutputType | null
    _max: MateriaMaxAggregateOutputType | null
  }

  type GetMateriaGroupByPayload<T extends MateriaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MateriaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MateriaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MateriaGroupByOutputType[P]>
            : GetScalarType<T[P], MateriaGroupByOutputType[P]>
        }
      >
    >


  export type MateriaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    codigo?: boolean
    estrutura?: boolean
    cursoCodigo?: boolean
    equivalentes?: boolean | Materia$equivalentesArgs<ExtArgs>
    iquivalentesDe?: boolean | Materia$iquivalentesDeArgs<ExtArgs>
    instancias?: boolean | Materia$instanciasArgs<ExtArgs>
    curso?: boolean | CursoDefaultArgs<ExtArgs>
    _count?: boolean | MateriaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materia"]>

  export type MateriaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    codigo?: boolean
    estrutura?: boolean
    cursoCodigo?: boolean
    curso?: boolean | CursoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materia"]>

  export type MateriaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nome?: boolean
    codigo?: boolean
    estrutura?: boolean
    cursoCodigo?: boolean
    curso?: boolean | CursoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["materia"]>

  export type MateriaSelectScalar = {
    id?: boolean
    nome?: boolean
    codigo?: boolean
    estrutura?: boolean
    cursoCodigo?: boolean
  }

  export type MateriaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nome" | "codigo" | "estrutura" | "cursoCodigo", ExtArgs["result"]["materia"]>
  export type MateriaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equivalentes?: boolean | Materia$equivalentesArgs<ExtArgs>
    iquivalentesDe?: boolean | Materia$iquivalentesDeArgs<ExtArgs>
    instancias?: boolean | Materia$instanciasArgs<ExtArgs>
    curso?: boolean | CursoDefaultArgs<ExtArgs>
    _count?: boolean | MateriaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MateriaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    curso?: boolean | CursoDefaultArgs<ExtArgs>
  }
  export type MateriaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    curso?: boolean | CursoDefaultArgs<ExtArgs>
  }

  export type $MateriaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Materia"
    objects: {
      equivalentes: Prisma.$EquivalentePayload<ExtArgs>[]
      iquivalentesDe: Prisma.$EquivalentePayload<ExtArgs>[]
      instancias: Prisma.$InstanciaPayload<ExtArgs>[]
      curso: Prisma.$CursoPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nome: string
      codigo: string
      estrutura: string
      cursoCodigo: string
    }, ExtArgs["result"]["materia"]>
    composites: {}
  }

  type MateriaGetPayload<S extends boolean | null | undefined | MateriaDefaultArgs> = $Result.GetResult<Prisma.$MateriaPayload, S>

  type MateriaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MateriaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MateriaCountAggregateInputType | true
    }

  export interface MateriaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Materia'], meta: { name: 'Materia' } }
    /**
     * Find zero or one Materia that matches the filter.
     * @param {MateriaFindUniqueArgs} args - Arguments to find a Materia
     * @example
     * // Get one Materia
     * const materia = await prisma.materia.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MateriaFindUniqueArgs>(args: SelectSubset<T, MateriaFindUniqueArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Materia that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MateriaFindUniqueOrThrowArgs} args - Arguments to find a Materia
     * @example
     * // Get one Materia
     * const materia = await prisma.materia.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MateriaFindUniqueOrThrowArgs>(args: SelectSubset<T, MateriaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Materia that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriaFindFirstArgs} args - Arguments to find a Materia
     * @example
     * // Get one Materia
     * const materia = await prisma.materia.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MateriaFindFirstArgs>(args?: SelectSubset<T, MateriaFindFirstArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Materia that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriaFindFirstOrThrowArgs} args - Arguments to find a Materia
     * @example
     * // Get one Materia
     * const materia = await prisma.materia.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MateriaFindFirstOrThrowArgs>(args?: SelectSubset<T, MateriaFindFirstOrThrowArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Materias that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Materias
     * const materias = await prisma.materia.findMany()
     * 
     * // Get first 10 Materias
     * const materias = await prisma.materia.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const materiaWithIdOnly = await prisma.materia.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MateriaFindManyArgs>(args?: SelectSubset<T, MateriaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Materia.
     * @param {MateriaCreateArgs} args - Arguments to create a Materia.
     * @example
     * // Create one Materia
     * const Materia = await prisma.materia.create({
     *   data: {
     *     // ... data to create a Materia
     *   }
     * })
     * 
     */
    create<T extends MateriaCreateArgs>(args: SelectSubset<T, MateriaCreateArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Materias.
     * @param {MateriaCreateManyArgs} args - Arguments to create many Materias.
     * @example
     * // Create many Materias
     * const materia = await prisma.materia.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MateriaCreateManyArgs>(args?: SelectSubset<T, MateriaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Materias and returns the data saved in the database.
     * @param {MateriaCreateManyAndReturnArgs} args - Arguments to create many Materias.
     * @example
     * // Create many Materias
     * const materia = await prisma.materia.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Materias and only return the `id`
     * const materiaWithIdOnly = await prisma.materia.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MateriaCreateManyAndReturnArgs>(args?: SelectSubset<T, MateriaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Materia.
     * @param {MateriaDeleteArgs} args - Arguments to delete one Materia.
     * @example
     * // Delete one Materia
     * const Materia = await prisma.materia.delete({
     *   where: {
     *     // ... filter to delete one Materia
     *   }
     * })
     * 
     */
    delete<T extends MateriaDeleteArgs>(args: SelectSubset<T, MateriaDeleteArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Materia.
     * @param {MateriaUpdateArgs} args - Arguments to update one Materia.
     * @example
     * // Update one Materia
     * const materia = await prisma.materia.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MateriaUpdateArgs>(args: SelectSubset<T, MateriaUpdateArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Materias.
     * @param {MateriaDeleteManyArgs} args - Arguments to filter Materias to delete.
     * @example
     * // Delete a few Materias
     * const { count } = await prisma.materia.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MateriaDeleteManyArgs>(args?: SelectSubset<T, MateriaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Materias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Materias
     * const materia = await prisma.materia.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MateriaUpdateManyArgs>(args: SelectSubset<T, MateriaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Materias and returns the data updated in the database.
     * @param {MateriaUpdateManyAndReturnArgs} args - Arguments to update many Materias.
     * @example
     * // Update many Materias
     * const materia = await prisma.materia.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Materias and only return the `id`
     * const materiaWithIdOnly = await prisma.materia.updateManyAndReturn({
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
    updateManyAndReturn<T extends MateriaUpdateManyAndReturnArgs>(args: SelectSubset<T, MateriaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Materia.
     * @param {MateriaUpsertArgs} args - Arguments to update or create a Materia.
     * @example
     * // Update or create a Materia
     * const materia = await prisma.materia.upsert({
     *   create: {
     *     // ... data to create a Materia
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Materia we want to update
     *   }
     * })
     */
    upsert<T extends MateriaUpsertArgs>(args: SelectSubset<T, MateriaUpsertArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Materias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriaCountArgs} args - Arguments to filter Materias to count.
     * @example
     * // Count the number of Materias
     * const count = await prisma.materia.count({
     *   where: {
     *     // ... the filter for the Materias we want to count
     *   }
     * })
    **/
    count<T extends MateriaCountArgs>(
      args?: Subset<T, MateriaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MateriaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Materia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends MateriaAggregateArgs>(args: Subset<T, MateriaAggregateArgs>): Prisma.PrismaPromise<GetMateriaAggregateType<T>>

    /**
     * Group by Materia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MateriaGroupByArgs} args - Group by arguments.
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
      T extends MateriaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MateriaGroupByArgs['orderBy'] }
        : { orderBy?: MateriaGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, MateriaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMateriaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Materia model
   */
  readonly fields: MateriaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Materia.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MateriaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    equivalentes<T extends Materia$equivalentesArgs<ExtArgs> = {}>(args?: Subset<T, Materia$equivalentesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    iquivalentesDe<T extends Materia$iquivalentesDeArgs<ExtArgs> = {}>(args?: Subset<T, Materia$iquivalentesDeArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    instancias<T extends Materia$instanciasArgs<ExtArgs> = {}>(args?: Subset<T, Materia$instanciasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    curso<T extends CursoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CursoDefaultArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Materia model
   */
  interface MateriaFieldRefs {
    readonly id: FieldRef<"Materia", 'Int'>
    readonly nome: FieldRef<"Materia", 'String'>
    readonly codigo: FieldRef<"Materia", 'String'>
    readonly estrutura: FieldRef<"Materia", 'String'>
    readonly cursoCodigo: FieldRef<"Materia", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Materia findUnique
   */
  export type MateriaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * Filter, which Materia to fetch.
     */
    where: MateriaWhereUniqueInput
  }

  /**
   * Materia findUniqueOrThrow
   */
  export type MateriaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * Filter, which Materia to fetch.
     */
    where: MateriaWhereUniqueInput
  }

  /**
   * Materia findFirst
   */
  export type MateriaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * Filter, which Materia to fetch.
     */
    where?: MateriaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Materias to fetch.
     */
    orderBy?: MateriaOrderByWithRelationInput | MateriaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Materias.
     */
    cursor?: MateriaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Materias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Materias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Materias.
     */
    distinct?: MateriaScalarFieldEnum | MateriaScalarFieldEnum[]
  }

  /**
   * Materia findFirstOrThrow
   */
  export type MateriaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * Filter, which Materia to fetch.
     */
    where?: MateriaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Materias to fetch.
     */
    orderBy?: MateriaOrderByWithRelationInput | MateriaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Materias.
     */
    cursor?: MateriaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Materias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Materias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Materias.
     */
    distinct?: MateriaScalarFieldEnum | MateriaScalarFieldEnum[]
  }

  /**
   * Materia findMany
   */
  export type MateriaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * Filter, which Materias to fetch.
     */
    where?: MateriaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Materias to fetch.
     */
    orderBy?: MateriaOrderByWithRelationInput | MateriaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Materias.
     */
    cursor?: MateriaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Materias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Materias.
     */
    skip?: number
    distinct?: MateriaScalarFieldEnum | MateriaScalarFieldEnum[]
  }

  /**
   * Materia create
   */
  export type MateriaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * The data needed to create a Materia.
     */
    data: XOR<MateriaCreateInput, MateriaUncheckedCreateInput>
  }

  /**
   * Materia createMany
   */
  export type MateriaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Materias.
     */
    data: MateriaCreateManyInput | MateriaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Materia createManyAndReturn
   */
  export type MateriaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * The data used to create many Materias.
     */
    data: MateriaCreateManyInput | MateriaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Materia update
   */
  export type MateriaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * The data needed to update a Materia.
     */
    data: XOR<MateriaUpdateInput, MateriaUncheckedUpdateInput>
    /**
     * Choose, which Materia to update.
     */
    where: MateriaWhereUniqueInput
  }

  /**
   * Materia updateMany
   */
  export type MateriaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Materias.
     */
    data: XOR<MateriaUpdateManyMutationInput, MateriaUncheckedUpdateManyInput>
    /**
     * Filter which Materias to update
     */
    where?: MateriaWhereInput
    /**
     * Limit how many Materias to update.
     */
    limit?: number
  }

  /**
   * Materia updateManyAndReturn
   */
  export type MateriaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * The data used to update Materias.
     */
    data: XOR<MateriaUpdateManyMutationInput, MateriaUncheckedUpdateManyInput>
    /**
     * Filter which Materias to update
     */
    where?: MateriaWhereInput
    /**
     * Limit how many Materias to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Materia upsert
   */
  export type MateriaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * The filter to search for the Materia to update in case it exists.
     */
    where: MateriaWhereUniqueInput
    /**
     * In case the Materia found by the `where` argument doesn't exist, create a new Materia with this data.
     */
    create: XOR<MateriaCreateInput, MateriaUncheckedCreateInput>
    /**
     * In case the Materia was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MateriaUpdateInput, MateriaUncheckedUpdateInput>
  }

  /**
   * Materia delete
   */
  export type MateriaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    /**
     * Filter which Materia to delete.
     */
    where: MateriaWhereUniqueInput
  }

  /**
   * Materia deleteMany
   */
  export type MateriaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Materias to delete
     */
    where?: MateriaWhereInput
    /**
     * Limit how many Materias to delete.
     */
    limit?: number
  }

  /**
   * Materia.equivalentes
   */
  export type Materia$equivalentesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    where?: EquivalenteWhereInput
    orderBy?: EquivalenteOrderByWithRelationInput | EquivalenteOrderByWithRelationInput[]
    cursor?: EquivalenteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EquivalenteScalarFieldEnum | EquivalenteScalarFieldEnum[]
  }

  /**
   * Materia.iquivalentesDe
   */
  export type Materia$iquivalentesDeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    where?: EquivalenteWhereInput
    orderBy?: EquivalenteOrderByWithRelationInput | EquivalenteOrderByWithRelationInput[]
    cursor?: EquivalenteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EquivalenteScalarFieldEnum | EquivalenteScalarFieldEnum[]
  }

  /**
   * Materia.instancias
   */
  export type Materia$instanciasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    where?: InstanciaWhereInput
    orderBy?: InstanciaOrderByWithRelationInput | InstanciaOrderByWithRelationInput[]
    cursor?: InstanciaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InstanciaScalarFieldEnum | InstanciaScalarFieldEnum[]
  }

  /**
   * Materia without action
   */
  export type MateriaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
  }


  /**
   * Model Equivalente
   */

  export type AggregateEquivalente = {
    _count: EquivalenteCountAggregateOutputType | null
    _avg: EquivalenteAvgAggregateOutputType | null
    _sum: EquivalenteSumAggregateOutputType | null
    _min: EquivalenteMinAggregateOutputType | null
    _max: EquivalenteMaxAggregateOutputType | null
  }

  export type EquivalenteAvgAggregateOutputType = {
    materiaBaseId: number | null
    materiaEquivalenteId: number | null
  }

  export type EquivalenteSumAggregateOutputType = {
    materiaBaseId: number | null
    materiaEquivalenteId: number | null
  }

  export type EquivalenteMinAggregateOutputType = {
    materiaBaseId: number | null
    materiaEquivalenteId: number | null
  }

  export type EquivalenteMaxAggregateOutputType = {
    materiaBaseId: number | null
    materiaEquivalenteId: number | null
  }

  export type EquivalenteCountAggregateOutputType = {
    materiaBaseId: number
    materiaEquivalenteId: number
    _all: number
  }


  export type EquivalenteAvgAggregateInputType = {
    materiaBaseId?: true
    materiaEquivalenteId?: true
  }

  export type EquivalenteSumAggregateInputType = {
    materiaBaseId?: true
    materiaEquivalenteId?: true
  }

  export type EquivalenteMinAggregateInputType = {
    materiaBaseId?: true
    materiaEquivalenteId?: true
  }

  export type EquivalenteMaxAggregateInputType = {
    materiaBaseId?: true
    materiaEquivalenteId?: true
  }

  export type EquivalenteCountAggregateInputType = {
    materiaBaseId?: true
    materiaEquivalenteId?: true
    _all?: true
  }

  export type EquivalenteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Equivalente to aggregate.
     */
    where?: EquivalenteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Equivalentes to fetch.
     */
    orderBy?: EquivalenteOrderByWithRelationInput | EquivalenteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EquivalenteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Equivalentes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Equivalentes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Equivalentes
    **/
    _count?: true | EquivalenteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EquivalenteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EquivalenteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EquivalenteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EquivalenteMaxAggregateInputType
  }

  export type GetEquivalenteAggregateType<T extends EquivalenteAggregateArgs> = {
        [P in keyof T & keyof AggregateEquivalente]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEquivalente[P]>
      : GetScalarType<T[P], AggregateEquivalente[P]>
  }




  export type EquivalenteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EquivalenteWhereInput
    orderBy?: EquivalenteOrderByWithAggregationInput | EquivalenteOrderByWithAggregationInput[]
    by: EquivalenteScalarFieldEnum[] | EquivalenteScalarFieldEnum
    having?: EquivalenteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EquivalenteCountAggregateInputType | true
    _avg?: EquivalenteAvgAggregateInputType
    _sum?: EquivalenteSumAggregateInputType
    _min?: EquivalenteMinAggregateInputType
    _max?: EquivalenteMaxAggregateInputType
  }

  export type EquivalenteGroupByOutputType = {
    materiaBaseId: number
    materiaEquivalenteId: number
    _count: EquivalenteCountAggregateOutputType | null
    _avg: EquivalenteAvgAggregateOutputType | null
    _sum: EquivalenteSumAggregateOutputType | null
    _min: EquivalenteMinAggregateOutputType | null
    _max: EquivalenteMaxAggregateOutputType | null
  }

  type GetEquivalenteGroupByPayload<T extends EquivalenteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EquivalenteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EquivalenteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EquivalenteGroupByOutputType[P]>
            : GetScalarType<T[P], EquivalenteGroupByOutputType[P]>
        }
      >
    >


  export type EquivalenteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    materiaBaseId?: boolean
    materiaEquivalenteId?: boolean
    materiaBase?: boolean | MateriaDefaultArgs<ExtArgs>
    materiaEquivalente?: boolean | MateriaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["equivalente"]>

  export type EquivalenteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    materiaBaseId?: boolean
    materiaEquivalenteId?: boolean
    materiaBase?: boolean | MateriaDefaultArgs<ExtArgs>
    materiaEquivalente?: boolean | MateriaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["equivalente"]>

  export type EquivalenteSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    materiaBaseId?: boolean
    materiaEquivalenteId?: boolean
    materiaBase?: boolean | MateriaDefaultArgs<ExtArgs>
    materiaEquivalente?: boolean | MateriaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["equivalente"]>

  export type EquivalenteSelectScalar = {
    materiaBaseId?: boolean
    materiaEquivalenteId?: boolean
  }

  export type EquivalenteOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"materiaBaseId" | "materiaEquivalenteId", ExtArgs["result"]["equivalente"]>
  export type EquivalenteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materiaBase?: boolean | MateriaDefaultArgs<ExtArgs>
    materiaEquivalente?: boolean | MateriaDefaultArgs<ExtArgs>
  }
  export type EquivalenteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materiaBase?: boolean | MateriaDefaultArgs<ExtArgs>
    materiaEquivalente?: boolean | MateriaDefaultArgs<ExtArgs>
  }
  export type EquivalenteIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materiaBase?: boolean | MateriaDefaultArgs<ExtArgs>
    materiaEquivalente?: boolean | MateriaDefaultArgs<ExtArgs>
  }

  export type $EquivalentePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Equivalente"
    objects: {
      materiaBase: Prisma.$MateriaPayload<ExtArgs>
      materiaEquivalente: Prisma.$MateriaPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      materiaBaseId: number
      materiaEquivalenteId: number
    }, ExtArgs["result"]["equivalente"]>
    composites: {}
  }

  type EquivalenteGetPayload<S extends boolean | null | undefined | EquivalenteDefaultArgs> = $Result.GetResult<Prisma.$EquivalentePayload, S>

  type EquivalenteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EquivalenteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EquivalenteCountAggregateInputType | true
    }

  export interface EquivalenteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Equivalente'], meta: { name: 'Equivalente' } }
    /**
     * Find zero or one Equivalente that matches the filter.
     * @param {EquivalenteFindUniqueArgs} args - Arguments to find a Equivalente
     * @example
     * // Get one Equivalente
     * const equivalente = await prisma.equivalente.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EquivalenteFindUniqueArgs>(args: SelectSubset<T, EquivalenteFindUniqueArgs<ExtArgs>>): Prisma__EquivalenteClient<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Equivalente that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EquivalenteFindUniqueOrThrowArgs} args - Arguments to find a Equivalente
     * @example
     * // Get one Equivalente
     * const equivalente = await prisma.equivalente.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EquivalenteFindUniqueOrThrowArgs>(args: SelectSubset<T, EquivalenteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EquivalenteClient<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Equivalente that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EquivalenteFindFirstArgs} args - Arguments to find a Equivalente
     * @example
     * // Get one Equivalente
     * const equivalente = await prisma.equivalente.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EquivalenteFindFirstArgs>(args?: SelectSubset<T, EquivalenteFindFirstArgs<ExtArgs>>): Prisma__EquivalenteClient<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Equivalente that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EquivalenteFindFirstOrThrowArgs} args - Arguments to find a Equivalente
     * @example
     * // Get one Equivalente
     * const equivalente = await prisma.equivalente.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EquivalenteFindFirstOrThrowArgs>(args?: SelectSubset<T, EquivalenteFindFirstOrThrowArgs<ExtArgs>>): Prisma__EquivalenteClient<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Equivalentes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EquivalenteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Equivalentes
     * const equivalentes = await prisma.equivalente.findMany()
     * 
     * // Get first 10 Equivalentes
     * const equivalentes = await prisma.equivalente.findMany({ take: 10 })
     * 
     * // Only select the `materiaBaseId`
     * const equivalenteWithMateriaBaseIdOnly = await prisma.equivalente.findMany({ select: { materiaBaseId: true } })
     * 
     */
    findMany<T extends EquivalenteFindManyArgs>(args?: SelectSubset<T, EquivalenteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Equivalente.
     * @param {EquivalenteCreateArgs} args - Arguments to create a Equivalente.
     * @example
     * // Create one Equivalente
     * const Equivalente = await prisma.equivalente.create({
     *   data: {
     *     // ... data to create a Equivalente
     *   }
     * })
     * 
     */
    create<T extends EquivalenteCreateArgs>(args: SelectSubset<T, EquivalenteCreateArgs<ExtArgs>>): Prisma__EquivalenteClient<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Equivalentes.
     * @param {EquivalenteCreateManyArgs} args - Arguments to create many Equivalentes.
     * @example
     * // Create many Equivalentes
     * const equivalente = await prisma.equivalente.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EquivalenteCreateManyArgs>(args?: SelectSubset<T, EquivalenteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Equivalentes and returns the data saved in the database.
     * @param {EquivalenteCreateManyAndReturnArgs} args - Arguments to create many Equivalentes.
     * @example
     * // Create many Equivalentes
     * const equivalente = await prisma.equivalente.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Equivalentes and only return the `materiaBaseId`
     * const equivalenteWithMateriaBaseIdOnly = await prisma.equivalente.createManyAndReturn({
     *   select: { materiaBaseId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EquivalenteCreateManyAndReturnArgs>(args?: SelectSubset<T, EquivalenteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Equivalente.
     * @param {EquivalenteDeleteArgs} args - Arguments to delete one Equivalente.
     * @example
     * // Delete one Equivalente
     * const Equivalente = await prisma.equivalente.delete({
     *   where: {
     *     // ... filter to delete one Equivalente
     *   }
     * })
     * 
     */
    delete<T extends EquivalenteDeleteArgs>(args: SelectSubset<T, EquivalenteDeleteArgs<ExtArgs>>): Prisma__EquivalenteClient<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Equivalente.
     * @param {EquivalenteUpdateArgs} args - Arguments to update one Equivalente.
     * @example
     * // Update one Equivalente
     * const equivalente = await prisma.equivalente.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EquivalenteUpdateArgs>(args: SelectSubset<T, EquivalenteUpdateArgs<ExtArgs>>): Prisma__EquivalenteClient<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Equivalentes.
     * @param {EquivalenteDeleteManyArgs} args - Arguments to filter Equivalentes to delete.
     * @example
     * // Delete a few Equivalentes
     * const { count } = await prisma.equivalente.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EquivalenteDeleteManyArgs>(args?: SelectSubset<T, EquivalenteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Equivalentes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EquivalenteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Equivalentes
     * const equivalente = await prisma.equivalente.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EquivalenteUpdateManyArgs>(args: SelectSubset<T, EquivalenteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Equivalentes and returns the data updated in the database.
     * @param {EquivalenteUpdateManyAndReturnArgs} args - Arguments to update many Equivalentes.
     * @example
     * // Update many Equivalentes
     * const equivalente = await prisma.equivalente.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Equivalentes and only return the `materiaBaseId`
     * const equivalenteWithMateriaBaseIdOnly = await prisma.equivalente.updateManyAndReturn({
     *   select: { materiaBaseId: true },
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
    updateManyAndReturn<T extends EquivalenteUpdateManyAndReturnArgs>(args: SelectSubset<T, EquivalenteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Equivalente.
     * @param {EquivalenteUpsertArgs} args - Arguments to update or create a Equivalente.
     * @example
     * // Update or create a Equivalente
     * const equivalente = await prisma.equivalente.upsert({
     *   create: {
     *     // ... data to create a Equivalente
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Equivalente we want to update
     *   }
     * })
     */
    upsert<T extends EquivalenteUpsertArgs>(args: SelectSubset<T, EquivalenteUpsertArgs<ExtArgs>>): Prisma__EquivalenteClient<$Result.GetResult<Prisma.$EquivalentePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Equivalentes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EquivalenteCountArgs} args - Arguments to filter Equivalentes to count.
     * @example
     * // Count the number of Equivalentes
     * const count = await prisma.equivalente.count({
     *   where: {
     *     // ... the filter for the Equivalentes we want to count
     *   }
     * })
    **/
    count<T extends EquivalenteCountArgs>(
      args?: Subset<T, EquivalenteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EquivalenteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Equivalente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EquivalenteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EquivalenteAggregateArgs>(args: Subset<T, EquivalenteAggregateArgs>): Prisma.PrismaPromise<GetEquivalenteAggregateType<T>>

    /**
     * Group by Equivalente.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EquivalenteGroupByArgs} args - Group by arguments.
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
      T extends EquivalenteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EquivalenteGroupByArgs['orderBy'] }
        : { orderBy?: EquivalenteGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, EquivalenteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEquivalenteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Equivalente model
   */
  readonly fields: EquivalenteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Equivalente.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EquivalenteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    materiaBase<T extends MateriaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MateriaDefaultArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    materiaEquivalente<T extends MateriaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MateriaDefaultArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Equivalente model
   */
  interface EquivalenteFieldRefs {
    readonly materiaBaseId: FieldRef<"Equivalente", 'Int'>
    readonly materiaEquivalenteId: FieldRef<"Equivalente", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Equivalente findUnique
   */
  export type EquivalenteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * Filter, which Equivalente to fetch.
     */
    where: EquivalenteWhereUniqueInput
  }

  /**
   * Equivalente findUniqueOrThrow
   */
  export type EquivalenteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * Filter, which Equivalente to fetch.
     */
    where: EquivalenteWhereUniqueInput
  }

  /**
   * Equivalente findFirst
   */
  export type EquivalenteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * Filter, which Equivalente to fetch.
     */
    where?: EquivalenteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Equivalentes to fetch.
     */
    orderBy?: EquivalenteOrderByWithRelationInput | EquivalenteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Equivalentes.
     */
    cursor?: EquivalenteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Equivalentes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Equivalentes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Equivalentes.
     */
    distinct?: EquivalenteScalarFieldEnum | EquivalenteScalarFieldEnum[]
  }

  /**
   * Equivalente findFirstOrThrow
   */
  export type EquivalenteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * Filter, which Equivalente to fetch.
     */
    where?: EquivalenteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Equivalentes to fetch.
     */
    orderBy?: EquivalenteOrderByWithRelationInput | EquivalenteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Equivalentes.
     */
    cursor?: EquivalenteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Equivalentes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Equivalentes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Equivalentes.
     */
    distinct?: EquivalenteScalarFieldEnum | EquivalenteScalarFieldEnum[]
  }

  /**
   * Equivalente findMany
   */
  export type EquivalenteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * Filter, which Equivalentes to fetch.
     */
    where?: EquivalenteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Equivalentes to fetch.
     */
    orderBy?: EquivalenteOrderByWithRelationInput | EquivalenteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Equivalentes.
     */
    cursor?: EquivalenteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Equivalentes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Equivalentes.
     */
    skip?: number
    distinct?: EquivalenteScalarFieldEnum | EquivalenteScalarFieldEnum[]
  }

  /**
   * Equivalente create
   */
  export type EquivalenteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * The data needed to create a Equivalente.
     */
    data: XOR<EquivalenteCreateInput, EquivalenteUncheckedCreateInput>
  }

  /**
   * Equivalente createMany
   */
  export type EquivalenteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Equivalentes.
     */
    data: EquivalenteCreateManyInput | EquivalenteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Equivalente createManyAndReturn
   */
  export type EquivalenteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * The data used to create many Equivalentes.
     */
    data: EquivalenteCreateManyInput | EquivalenteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Equivalente update
   */
  export type EquivalenteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * The data needed to update a Equivalente.
     */
    data: XOR<EquivalenteUpdateInput, EquivalenteUncheckedUpdateInput>
    /**
     * Choose, which Equivalente to update.
     */
    where: EquivalenteWhereUniqueInput
  }

  /**
   * Equivalente updateMany
   */
  export type EquivalenteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Equivalentes.
     */
    data: XOR<EquivalenteUpdateManyMutationInput, EquivalenteUncheckedUpdateManyInput>
    /**
     * Filter which Equivalentes to update
     */
    where?: EquivalenteWhereInput
    /**
     * Limit how many Equivalentes to update.
     */
    limit?: number
  }

  /**
   * Equivalente updateManyAndReturn
   */
  export type EquivalenteUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * The data used to update Equivalentes.
     */
    data: XOR<EquivalenteUpdateManyMutationInput, EquivalenteUncheckedUpdateManyInput>
    /**
     * Filter which Equivalentes to update
     */
    where?: EquivalenteWhereInput
    /**
     * Limit how many Equivalentes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Equivalente upsert
   */
  export type EquivalenteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * The filter to search for the Equivalente to update in case it exists.
     */
    where: EquivalenteWhereUniqueInput
    /**
     * In case the Equivalente found by the `where` argument doesn't exist, create a new Equivalente with this data.
     */
    create: XOR<EquivalenteCreateInput, EquivalenteUncheckedCreateInput>
    /**
     * In case the Equivalente was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EquivalenteUpdateInput, EquivalenteUncheckedUpdateInput>
  }

  /**
   * Equivalente delete
   */
  export type EquivalenteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
    /**
     * Filter which Equivalente to delete.
     */
    where: EquivalenteWhereUniqueInput
  }

  /**
   * Equivalente deleteMany
   */
  export type EquivalenteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Equivalentes to delete
     */
    where?: EquivalenteWhereInput
    /**
     * Limit how many Equivalentes to delete.
     */
    limit?: number
  }

  /**
   * Equivalente without action
   */
  export type EquivalenteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Equivalente
     */
    select?: EquivalenteSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Equivalente
     */
    omit?: EquivalenteOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EquivalenteInclude<ExtArgs> | null
  }


  /**
   * Model Curso
   */

  export type AggregateCurso = {
    _count: CursoCountAggregateOutputType | null
    _min: CursoMinAggregateOutputType | null
    _max: CursoMaxAggregateOutputType | null
  }

  export type CursoMinAggregateOutputType = {
    nome: string | null
    campus: string | null
    codigo: string | null
  }

  export type CursoMaxAggregateOutputType = {
    nome: string | null
    campus: string | null
    codigo: string | null
  }

  export type CursoCountAggregateOutputType = {
    nome: number
    campus: number
    codigo: number
    _all: number
  }


  export type CursoMinAggregateInputType = {
    nome?: true
    campus?: true
    codigo?: true
  }

  export type CursoMaxAggregateInputType = {
    nome?: true
    campus?: true
    codigo?: true
  }

  export type CursoCountAggregateInputType = {
    nome?: true
    campus?: true
    codigo?: true
    _all?: true
  }

  export type CursoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Curso to aggregate.
     */
    where?: CursoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cursos to fetch.
     */
    orderBy?: CursoOrderByWithRelationInput | CursoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CursoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cursos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cursos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Cursos
    **/
    _count?: true | CursoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CursoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CursoMaxAggregateInputType
  }

  export type GetCursoAggregateType<T extends CursoAggregateArgs> = {
        [P in keyof T & keyof AggregateCurso]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCurso[P]>
      : GetScalarType<T[P], AggregateCurso[P]>
  }




  export type CursoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CursoWhereInput
    orderBy?: CursoOrderByWithAggregationInput | CursoOrderByWithAggregationInput[]
    by: CursoScalarFieldEnum[] | CursoScalarFieldEnum
    having?: CursoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CursoCountAggregateInputType | true
    _min?: CursoMinAggregateInputType
    _max?: CursoMaxAggregateInputType
  }

  export type CursoGroupByOutputType = {
    nome: string
    campus: string
    codigo: string
    _count: CursoCountAggregateOutputType | null
    _min: CursoMinAggregateOutputType | null
    _max: CursoMaxAggregateOutputType | null
  }

  type GetCursoGroupByPayload<T extends CursoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CursoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CursoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CursoGroupByOutputType[P]>
            : GetScalarType<T[P], CursoGroupByOutputType[P]>
        }
      >
    >


  export type CursoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    nome?: boolean
    campus?: boolean
    codigo?: boolean
    materias?: boolean | Curso$materiasArgs<ExtArgs>
    _count?: boolean | CursoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["curso"]>

  export type CursoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    nome?: boolean
    campus?: boolean
    codigo?: boolean
  }, ExtArgs["result"]["curso"]>

  export type CursoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    nome?: boolean
    campus?: boolean
    codigo?: boolean
  }, ExtArgs["result"]["curso"]>

  export type CursoSelectScalar = {
    nome?: boolean
    campus?: boolean
    codigo?: boolean
  }

  export type CursoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"nome" | "campus" | "codigo", ExtArgs["result"]["curso"]>
  export type CursoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materias?: boolean | Curso$materiasArgs<ExtArgs>
    _count?: boolean | CursoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CursoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CursoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CursoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Curso"
    objects: {
      materias: Prisma.$MateriaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      nome: string
      campus: string
      codigo: string
    }, ExtArgs["result"]["curso"]>
    composites: {}
  }

  type CursoGetPayload<S extends boolean | null | undefined | CursoDefaultArgs> = $Result.GetResult<Prisma.$CursoPayload, S>

  type CursoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CursoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CursoCountAggregateInputType | true
    }

  export interface CursoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Curso'], meta: { name: 'Curso' } }
    /**
     * Find zero or one Curso that matches the filter.
     * @param {CursoFindUniqueArgs} args - Arguments to find a Curso
     * @example
     * // Get one Curso
     * const curso = await prisma.curso.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CursoFindUniqueArgs>(args: SelectSubset<T, CursoFindUniqueArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Curso that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CursoFindUniqueOrThrowArgs} args - Arguments to find a Curso
     * @example
     * // Get one Curso
     * const curso = await prisma.curso.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CursoFindUniqueOrThrowArgs>(args: SelectSubset<T, CursoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Curso that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoFindFirstArgs} args - Arguments to find a Curso
     * @example
     * // Get one Curso
     * const curso = await prisma.curso.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CursoFindFirstArgs>(args?: SelectSubset<T, CursoFindFirstArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Curso that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoFindFirstOrThrowArgs} args - Arguments to find a Curso
     * @example
     * // Get one Curso
     * const curso = await prisma.curso.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CursoFindFirstOrThrowArgs>(args?: SelectSubset<T, CursoFindFirstOrThrowArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Cursos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Cursos
     * const cursos = await prisma.curso.findMany()
     * 
     * // Get first 10 Cursos
     * const cursos = await prisma.curso.findMany({ take: 10 })
     * 
     * // Only select the `nome`
     * const cursoWithNomeOnly = await prisma.curso.findMany({ select: { nome: true } })
     * 
     */
    findMany<T extends CursoFindManyArgs>(args?: SelectSubset<T, CursoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Curso.
     * @param {CursoCreateArgs} args - Arguments to create a Curso.
     * @example
     * // Create one Curso
     * const Curso = await prisma.curso.create({
     *   data: {
     *     // ... data to create a Curso
     *   }
     * })
     * 
     */
    create<T extends CursoCreateArgs>(args: SelectSubset<T, CursoCreateArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Cursos.
     * @param {CursoCreateManyArgs} args - Arguments to create many Cursos.
     * @example
     * // Create many Cursos
     * const curso = await prisma.curso.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CursoCreateManyArgs>(args?: SelectSubset<T, CursoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Cursos and returns the data saved in the database.
     * @param {CursoCreateManyAndReturnArgs} args - Arguments to create many Cursos.
     * @example
     * // Create many Cursos
     * const curso = await prisma.curso.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Cursos and only return the `nome`
     * const cursoWithNomeOnly = await prisma.curso.createManyAndReturn({
     *   select: { nome: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CursoCreateManyAndReturnArgs>(args?: SelectSubset<T, CursoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Curso.
     * @param {CursoDeleteArgs} args - Arguments to delete one Curso.
     * @example
     * // Delete one Curso
     * const Curso = await prisma.curso.delete({
     *   where: {
     *     // ... filter to delete one Curso
     *   }
     * })
     * 
     */
    delete<T extends CursoDeleteArgs>(args: SelectSubset<T, CursoDeleteArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Curso.
     * @param {CursoUpdateArgs} args - Arguments to update one Curso.
     * @example
     * // Update one Curso
     * const curso = await prisma.curso.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CursoUpdateArgs>(args: SelectSubset<T, CursoUpdateArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Cursos.
     * @param {CursoDeleteManyArgs} args - Arguments to filter Cursos to delete.
     * @example
     * // Delete a few Cursos
     * const { count } = await prisma.curso.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CursoDeleteManyArgs>(args?: SelectSubset<T, CursoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Cursos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Cursos
     * const curso = await prisma.curso.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CursoUpdateManyArgs>(args: SelectSubset<T, CursoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Cursos and returns the data updated in the database.
     * @param {CursoUpdateManyAndReturnArgs} args - Arguments to update many Cursos.
     * @example
     * // Update many Cursos
     * const curso = await prisma.curso.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Cursos and only return the `nome`
     * const cursoWithNomeOnly = await prisma.curso.updateManyAndReturn({
     *   select: { nome: true },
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
    updateManyAndReturn<T extends CursoUpdateManyAndReturnArgs>(args: SelectSubset<T, CursoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Curso.
     * @param {CursoUpsertArgs} args - Arguments to update or create a Curso.
     * @example
     * // Update or create a Curso
     * const curso = await prisma.curso.upsert({
     *   create: {
     *     // ... data to create a Curso
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Curso we want to update
     *   }
     * })
     */
    upsert<T extends CursoUpsertArgs>(args: SelectSubset<T, CursoUpsertArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Cursos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoCountArgs} args - Arguments to filter Cursos to count.
     * @example
     * // Count the number of Cursos
     * const count = await prisma.curso.count({
     *   where: {
     *     // ... the filter for the Cursos we want to count
     *   }
     * })
    **/
    count<T extends CursoCountArgs>(
      args?: Subset<T, CursoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CursoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Curso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends CursoAggregateArgs>(args: Subset<T, CursoAggregateArgs>): Prisma.PrismaPromise<GetCursoAggregateType<T>>

    /**
     * Group by Curso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoGroupByArgs} args - Group by arguments.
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
      T extends CursoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CursoGroupByArgs['orderBy'] }
        : { orderBy?: CursoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, CursoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCursoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Curso model
   */
  readonly fields: CursoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Curso.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CursoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    materias<T extends Curso$materiasArgs<ExtArgs> = {}>(args?: Subset<T, Curso$materiasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Curso model
   */
  interface CursoFieldRefs {
    readonly nome: FieldRef<"Curso", 'String'>
    readonly campus: FieldRef<"Curso", 'String'>
    readonly codigo: FieldRef<"Curso", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Curso findUnique
   */
  export type CursoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * Filter, which Curso to fetch.
     */
    where: CursoWhereUniqueInput
  }

  /**
   * Curso findUniqueOrThrow
   */
  export type CursoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * Filter, which Curso to fetch.
     */
    where: CursoWhereUniqueInput
  }

  /**
   * Curso findFirst
   */
  export type CursoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * Filter, which Curso to fetch.
     */
    where?: CursoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cursos to fetch.
     */
    orderBy?: CursoOrderByWithRelationInput | CursoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cursos.
     */
    cursor?: CursoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cursos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cursos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cursos.
     */
    distinct?: CursoScalarFieldEnum | CursoScalarFieldEnum[]
  }

  /**
   * Curso findFirstOrThrow
   */
  export type CursoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * Filter, which Curso to fetch.
     */
    where?: CursoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cursos to fetch.
     */
    orderBy?: CursoOrderByWithRelationInput | CursoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cursos.
     */
    cursor?: CursoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cursos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cursos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cursos.
     */
    distinct?: CursoScalarFieldEnum | CursoScalarFieldEnum[]
  }

  /**
   * Curso findMany
   */
  export type CursoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * Filter, which Cursos to fetch.
     */
    where?: CursoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cursos to fetch.
     */
    orderBy?: CursoOrderByWithRelationInput | CursoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Cursos.
     */
    cursor?: CursoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cursos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cursos.
     */
    skip?: number
    distinct?: CursoScalarFieldEnum | CursoScalarFieldEnum[]
  }

  /**
   * Curso create
   */
  export type CursoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * The data needed to create a Curso.
     */
    data: XOR<CursoCreateInput, CursoUncheckedCreateInput>
  }

  /**
   * Curso createMany
   */
  export type CursoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Cursos.
     */
    data: CursoCreateManyInput | CursoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Curso createManyAndReturn
   */
  export type CursoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * The data used to create many Cursos.
     */
    data: CursoCreateManyInput | CursoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Curso update
   */
  export type CursoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * The data needed to update a Curso.
     */
    data: XOR<CursoUpdateInput, CursoUncheckedUpdateInput>
    /**
     * Choose, which Curso to update.
     */
    where: CursoWhereUniqueInput
  }

  /**
   * Curso updateMany
   */
  export type CursoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Cursos.
     */
    data: XOR<CursoUpdateManyMutationInput, CursoUncheckedUpdateManyInput>
    /**
     * Filter which Cursos to update
     */
    where?: CursoWhereInput
    /**
     * Limit how many Cursos to update.
     */
    limit?: number
  }

  /**
   * Curso updateManyAndReturn
   */
  export type CursoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * The data used to update Cursos.
     */
    data: XOR<CursoUpdateManyMutationInput, CursoUncheckedUpdateManyInput>
    /**
     * Filter which Cursos to update
     */
    where?: CursoWhereInput
    /**
     * Limit how many Cursos to update.
     */
    limit?: number
  }

  /**
   * Curso upsert
   */
  export type CursoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * The filter to search for the Curso to update in case it exists.
     */
    where: CursoWhereUniqueInput
    /**
     * In case the Curso found by the `where` argument doesn't exist, create a new Curso with this data.
     */
    create: XOR<CursoCreateInput, CursoUncheckedCreateInput>
    /**
     * In case the Curso was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CursoUpdateInput, CursoUncheckedUpdateInput>
  }

  /**
   * Curso delete
   */
  export type CursoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
    /**
     * Filter which Curso to delete.
     */
    where: CursoWhereUniqueInput
  }

  /**
   * Curso deleteMany
   */
  export type CursoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cursos to delete
     */
    where?: CursoWhereInput
    /**
     * Limit how many Cursos to delete.
     */
    limit?: number
  }

  /**
   * Curso.materias
   */
  export type Curso$materiasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Materia
     */
    select?: MateriaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Materia
     */
    omit?: MateriaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MateriaInclude<ExtArgs> | null
    where?: MateriaWhereInput
    orderBy?: MateriaOrderByWithRelationInput | MateriaOrderByWithRelationInput[]
    cursor?: MateriaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MateriaScalarFieldEnum | MateriaScalarFieldEnum[]
  }

  /**
   * Curso without action
   */
  export type CursoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Curso
     */
    omit?: CursoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CursoInclude<ExtArgs> | null
  }


  /**
   * Model Instancia
   */

  export type AggregateInstancia = {
    _count: InstanciaCountAggregateOutputType | null
    _avg: InstanciaAvgAggregateOutputType | null
    _sum: InstanciaSumAggregateOutputType | null
    _min: InstanciaMinAggregateOutputType | null
    _max: InstanciaMaxAggregateOutputType | null
  }

  export type InstanciaAvgAggregateOutputType = {
    id: number | null
    semestre: number | null
    vagasRestantes: number | null
    vagasOfertadas: number | null
    materiaId: number | null
  }

  export type InstanciaSumAggregateOutputType = {
    id: number | null
    semestre: number | null
    vagasRestantes: number | null
    vagasOfertadas: number | null
    materiaId: number | null
  }

  export type InstanciaMinAggregateOutputType = {
    id: number | null
    periodo: string | null
    turma: string | null
    professor: string | null
    salas: string | null
    semestre: number | null
    vagasRestantes: number | null
    vagasOfertadas: number | null
    materiaId: number | null
  }

  export type InstanciaMaxAggregateOutputType = {
    id: number | null
    periodo: string | null
    turma: string | null
    professor: string | null
    salas: string | null
    semestre: number | null
    vagasRestantes: number | null
    vagasOfertadas: number | null
    materiaId: number | null
  }

  export type InstanciaCountAggregateOutputType = {
    id: number
    periodo: number
    turma: number
    professor: number
    salas: number
    semestre: number
    vagasRestantes: number
    vagasOfertadas: number
    materiaId: number
    _all: number
  }


  export type InstanciaAvgAggregateInputType = {
    id?: true
    semestre?: true
    vagasRestantes?: true
    vagasOfertadas?: true
    materiaId?: true
  }

  export type InstanciaSumAggregateInputType = {
    id?: true
    semestre?: true
    vagasRestantes?: true
    vagasOfertadas?: true
    materiaId?: true
  }

  export type InstanciaMinAggregateInputType = {
    id?: true
    periodo?: true
    turma?: true
    professor?: true
    salas?: true
    semestre?: true
    vagasRestantes?: true
    vagasOfertadas?: true
    materiaId?: true
  }

  export type InstanciaMaxAggregateInputType = {
    id?: true
    periodo?: true
    turma?: true
    professor?: true
    salas?: true
    semestre?: true
    vagasRestantes?: true
    vagasOfertadas?: true
    materiaId?: true
  }

  export type InstanciaCountAggregateInputType = {
    id?: true
    periodo?: true
    turma?: true
    professor?: true
    salas?: true
    semestre?: true
    vagasRestantes?: true
    vagasOfertadas?: true
    materiaId?: true
    _all?: true
  }

  export type InstanciaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Instancia to aggregate.
     */
    where?: InstanciaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Instancias to fetch.
     */
    orderBy?: InstanciaOrderByWithRelationInput | InstanciaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InstanciaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Instancias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Instancias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Instancias
    **/
    _count?: true | InstanciaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InstanciaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InstanciaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InstanciaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InstanciaMaxAggregateInputType
  }

  export type GetInstanciaAggregateType<T extends InstanciaAggregateArgs> = {
        [P in keyof T & keyof AggregateInstancia]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInstancia[P]>
      : GetScalarType<T[P], AggregateInstancia[P]>
  }




  export type InstanciaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InstanciaWhereInput
    orderBy?: InstanciaOrderByWithAggregationInput | InstanciaOrderByWithAggregationInput[]
    by: InstanciaScalarFieldEnum[] | InstanciaScalarFieldEnum
    having?: InstanciaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InstanciaCountAggregateInputType | true
    _avg?: InstanciaAvgAggregateInputType
    _sum?: InstanciaSumAggregateInputType
    _min?: InstanciaMinAggregateInputType
    _max?: InstanciaMaxAggregateInputType
  }

  export type InstanciaGroupByOutputType = {
    id: number
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre: number | null
    vagasRestantes: number
    vagasOfertadas: number
    materiaId: number
    _count: InstanciaCountAggregateOutputType | null
    _avg: InstanciaAvgAggregateOutputType | null
    _sum: InstanciaSumAggregateOutputType | null
    _min: InstanciaMinAggregateOutputType | null
    _max: InstanciaMaxAggregateOutputType | null
  }

  type GetInstanciaGroupByPayload<T extends InstanciaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InstanciaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InstanciaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InstanciaGroupByOutputType[P]>
            : GetScalarType<T[P], InstanciaGroupByOutputType[P]>
        }
      >
    >


  export type InstanciaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    periodo?: boolean
    turma?: boolean
    professor?: boolean
    salas?: boolean
    semestre?: boolean
    vagasRestantes?: boolean
    vagasOfertadas?: boolean
    materiaId?: boolean
    materia?: boolean | MateriaDefaultArgs<ExtArgs>
    horarios?: boolean | Instancia$horariosArgs<ExtArgs>
    _count?: boolean | InstanciaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instancia"]>

  export type InstanciaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    periodo?: boolean
    turma?: boolean
    professor?: boolean
    salas?: boolean
    semestre?: boolean
    vagasRestantes?: boolean
    vagasOfertadas?: boolean
    materiaId?: boolean
    materia?: boolean | MateriaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instancia"]>

  export type InstanciaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    periodo?: boolean
    turma?: boolean
    professor?: boolean
    salas?: boolean
    semestre?: boolean
    vagasRestantes?: boolean
    vagasOfertadas?: boolean
    materiaId?: boolean
    materia?: boolean | MateriaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["instancia"]>

  export type InstanciaSelectScalar = {
    id?: boolean
    periodo?: boolean
    turma?: boolean
    professor?: boolean
    salas?: boolean
    semestre?: boolean
    vagasRestantes?: boolean
    vagasOfertadas?: boolean
    materiaId?: boolean
  }

  export type InstanciaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "periodo" | "turma" | "professor" | "salas" | "semestre" | "vagasRestantes" | "vagasOfertadas" | "materiaId", ExtArgs["result"]["instancia"]>
  export type InstanciaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materia?: boolean | MateriaDefaultArgs<ExtArgs>
    horarios?: boolean | Instancia$horariosArgs<ExtArgs>
    _count?: boolean | InstanciaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InstanciaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materia?: boolean | MateriaDefaultArgs<ExtArgs>
  }
  export type InstanciaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    materia?: boolean | MateriaDefaultArgs<ExtArgs>
  }

  export type $InstanciaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Instancia"
    objects: {
      materia: Prisma.$MateriaPayload<ExtArgs>
      horarios: Prisma.$HorarioPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      periodo: string
      turma: string
      professor: string
      salas: string
      semestre: number | null
      vagasRestantes: number
      vagasOfertadas: number
      materiaId: number
    }, ExtArgs["result"]["instancia"]>
    composites: {}
  }

  type InstanciaGetPayload<S extends boolean | null | undefined | InstanciaDefaultArgs> = $Result.GetResult<Prisma.$InstanciaPayload, S>

  type InstanciaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InstanciaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InstanciaCountAggregateInputType | true
    }

  export interface InstanciaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Instancia'], meta: { name: 'Instancia' } }
    /**
     * Find zero or one Instancia that matches the filter.
     * @param {InstanciaFindUniqueArgs} args - Arguments to find a Instancia
     * @example
     * // Get one Instancia
     * const instancia = await prisma.instancia.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InstanciaFindUniqueArgs>(args: SelectSubset<T, InstanciaFindUniqueArgs<ExtArgs>>): Prisma__InstanciaClient<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Instancia that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InstanciaFindUniqueOrThrowArgs} args - Arguments to find a Instancia
     * @example
     * // Get one Instancia
     * const instancia = await prisma.instancia.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InstanciaFindUniqueOrThrowArgs>(args: SelectSubset<T, InstanciaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InstanciaClient<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Instancia that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstanciaFindFirstArgs} args - Arguments to find a Instancia
     * @example
     * // Get one Instancia
     * const instancia = await prisma.instancia.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InstanciaFindFirstArgs>(args?: SelectSubset<T, InstanciaFindFirstArgs<ExtArgs>>): Prisma__InstanciaClient<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Instancia that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstanciaFindFirstOrThrowArgs} args - Arguments to find a Instancia
     * @example
     * // Get one Instancia
     * const instancia = await prisma.instancia.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InstanciaFindFirstOrThrowArgs>(args?: SelectSubset<T, InstanciaFindFirstOrThrowArgs<ExtArgs>>): Prisma__InstanciaClient<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Instancias that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstanciaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Instancias
     * const instancias = await prisma.instancia.findMany()
     * 
     * // Get first 10 Instancias
     * const instancias = await prisma.instancia.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const instanciaWithIdOnly = await prisma.instancia.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InstanciaFindManyArgs>(args?: SelectSubset<T, InstanciaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Instancia.
     * @param {InstanciaCreateArgs} args - Arguments to create a Instancia.
     * @example
     * // Create one Instancia
     * const Instancia = await prisma.instancia.create({
     *   data: {
     *     // ... data to create a Instancia
     *   }
     * })
     * 
     */
    create<T extends InstanciaCreateArgs>(args: SelectSubset<T, InstanciaCreateArgs<ExtArgs>>): Prisma__InstanciaClient<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Instancias.
     * @param {InstanciaCreateManyArgs} args - Arguments to create many Instancias.
     * @example
     * // Create many Instancias
     * const instancia = await prisma.instancia.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InstanciaCreateManyArgs>(args?: SelectSubset<T, InstanciaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Instancias and returns the data saved in the database.
     * @param {InstanciaCreateManyAndReturnArgs} args - Arguments to create many Instancias.
     * @example
     * // Create many Instancias
     * const instancia = await prisma.instancia.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Instancias and only return the `id`
     * const instanciaWithIdOnly = await prisma.instancia.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InstanciaCreateManyAndReturnArgs>(args?: SelectSubset<T, InstanciaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Instancia.
     * @param {InstanciaDeleteArgs} args - Arguments to delete one Instancia.
     * @example
     * // Delete one Instancia
     * const Instancia = await prisma.instancia.delete({
     *   where: {
     *     // ... filter to delete one Instancia
     *   }
     * })
     * 
     */
    delete<T extends InstanciaDeleteArgs>(args: SelectSubset<T, InstanciaDeleteArgs<ExtArgs>>): Prisma__InstanciaClient<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Instancia.
     * @param {InstanciaUpdateArgs} args - Arguments to update one Instancia.
     * @example
     * // Update one Instancia
     * const instancia = await prisma.instancia.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InstanciaUpdateArgs>(args: SelectSubset<T, InstanciaUpdateArgs<ExtArgs>>): Prisma__InstanciaClient<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Instancias.
     * @param {InstanciaDeleteManyArgs} args - Arguments to filter Instancias to delete.
     * @example
     * // Delete a few Instancias
     * const { count } = await prisma.instancia.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InstanciaDeleteManyArgs>(args?: SelectSubset<T, InstanciaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Instancias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstanciaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Instancias
     * const instancia = await prisma.instancia.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InstanciaUpdateManyArgs>(args: SelectSubset<T, InstanciaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Instancias and returns the data updated in the database.
     * @param {InstanciaUpdateManyAndReturnArgs} args - Arguments to update many Instancias.
     * @example
     * // Update many Instancias
     * const instancia = await prisma.instancia.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Instancias and only return the `id`
     * const instanciaWithIdOnly = await prisma.instancia.updateManyAndReturn({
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
    updateManyAndReturn<T extends InstanciaUpdateManyAndReturnArgs>(args: SelectSubset<T, InstanciaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Instancia.
     * @param {InstanciaUpsertArgs} args - Arguments to update or create a Instancia.
     * @example
     * // Update or create a Instancia
     * const instancia = await prisma.instancia.upsert({
     *   create: {
     *     // ... data to create a Instancia
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Instancia we want to update
     *   }
     * })
     */
    upsert<T extends InstanciaUpsertArgs>(args: SelectSubset<T, InstanciaUpsertArgs<ExtArgs>>): Prisma__InstanciaClient<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Instancias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstanciaCountArgs} args - Arguments to filter Instancias to count.
     * @example
     * // Count the number of Instancias
     * const count = await prisma.instancia.count({
     *   where: {
     *     // ... the filter for the Instancias we want to count
     *   }
     * })
    **/
    count<T extends InstanciaCountArgs>(
      args?: Subset<T, InstanciaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InstanciaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Instancia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstanciaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InstanciaAggregateArgs>(args: Subset<T, InstanciaAggregateArgs>): Prisma.PrismaPromise<GetInstanciaAggregateType<T>>

    /**
     * Group by Instancia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InstanciaGroupByArgs} args - Group by arguments.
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
      T extends InstanciaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InstanciaGroupByArgs['orderBy'] }
        : { orderBy?: InstanciaGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, InstanciaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInstanciaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Instancia model
   */
  readonly fields: InstanciaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Instancia.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InstanciaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    materia<T extends MateriaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MateriaDefaultArgs<ExtArgs>>): Prisma__MateriaClient<$Result.GetResult<Prisma.$MateriaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    horarios<T extends Instancia$horariosArgs<ExtArgs> = {}>(args?: Subset<T, Instancia$horariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Instancia model
   */
  interface InstanciaFieldRefs {
    readonly id: FieldRef<"Instancia", 'Int'>
    readonly periodo: FieldRef<"Instancia", 'String'>
    readonly turma: FieldRef<"Instancia", 'String'>
    readonly professor: FieldRef<"Instancia", 'String'>
    readonly salas: FieldRef<"Instancia", 'String'>
    readonly semestre: FieldRef<"Instancia", 'Int'>
    readonly vagasRestantes: FieldRef<"Instancia", 'Int'>
    readonly vagasOfertadas: FieldRef<"Instancia", 'Int'>
    readonly materiaId: FieldRef<"Instancia", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Instancia findUnique
   */
  export type InstanciaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * Filter, which Instancia to fetch.
     */
    where: InstanciaWhereUniqueInput
  }

  /**
   * Instancia findUniqueOrThrow
   */
  export type InstanciaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * Filter, which Instancia to fetch.
     */
    where: InstanciaWhereUniqueInput
  }

  /**
   * Instancia findFirst
   */
  export type InstanciaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * Filter, which Instancia to fetch.
     */
    where?: InstanciaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Instancias to fetch.
     */
    orderBy?: InstanciaOrderByWithRelationInput | InstanciaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Instancias.
     */
    cursor?: InstanciaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Instancias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Instancias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Instancias.
     */
    distinct?: InstanciaScalarFieldEnum | InstanciaScalarFieldEnum[]
  }

  /**
   * Instancia findFirstOrThrow
   */
  export type InstanciaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * Filter, which Instancia to fetch.
     */
    where?: InstanciaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Instancias to fetch.
     */
    orderBy?: InstanciaOrderByWithRelationInput | InstanciaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Instancias.
     */
    cursor?: InstanciaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Instancias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Instancias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Instancias.
     */
    distinct?: InstanciaScalarFieldEnum | InstanciaScalarFieldEnum[]
  }

  /**
   * Instancia findMany
   */
  export type InstanciaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * Filter, which Instancias to fetch.
     */
    where?: InstanciaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Instancias to fetch.
     */
    orderBy?: InstanciaOrderByWithRelationInput | InstanciaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Instancias.
     */
    cursor?: InstanciaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Instancias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Instancias.
     */
    skip?: number
    distinct?: InstanciaScalarFieldEnum | InstanciaScalarFieldEnum[]
  }

  /**
   * Instancia create
   */
  export type InstanciaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * The data needed to create a Instancia.
     */
    data: XOR<InstanciaCreateInput, InstanciaUncheckedCreateInput>
  }

  /**
   * Instancia createMany
   */
  export type InstanciaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Instancias.
     */
    data: InstanciaCreateManyInput | InstanciaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Instancia createManyAndReturn
   */
  export type InstanciaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * The data used to create many Instancias.
     */
    data: InstanciaCreateManyInput | InstanciaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Instancia update
   */
  export type InstanciaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * The data needed to update a Instancia.
     */
    data: XOR<InstanciaUpdateInput, InstanciaUncheckedUpdateInput>
    /**
     * Choose, which Instancia to update.
     */
    where: InstanciaWhereUniqueInput
  }

  /**
   * Instancia updateMany
   */
  export type InstanciaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Instancias.
     */
    data: XOR<InstanciaUpdateManyMutationInput, InstanciaUncheckedUpdateManyInput>
    /**
     * Filter which Instancias to update
     */
    where?: InstanciaWhereInput
    /**
     * Limit how many Instancias to update.
     */
    limit?: number
  }

  /**
   * Instancia updateManyAndReturn
   */
  export type InstanciaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * The data used to update Instancias.
     */
    data: XOR<InstanciaUpdateManyMutationInput, InstanciaUncheckedUpdateManyInput>
    /**
     * Filter which Instancias to update
     */
    where?: InstanciaWhereInput
    /**
     * Limit how many Instancias to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Instancia upsert
   */
  export type InstanciaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * The filter to search for the Instancia to update in case it exists.
     */
    where: InstanciaWhereUniqueInput
    /**
     * In case the Instancia found by the `where` argument doesn't exist, create a new Instancia with this data.
     */
    create: XOR<InstanciaCreateInput, InstanciaUncheckedCreateInput>
    /**
     * In case the Instancia was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InstanciaUpdateInput, InstanciaUncheckedUpdateInput>
  }

  /**
   * Instancia delete
   */
  export type InstanciaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    /**
     * Filter which Instancia to delete.
     */
    where: InstanciaWhereUniqueInput
  }

  /**
   * Instancia deleteMany
   */
  export type InstanciaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Instancias to delete
     */
    where?: InstanciaWhereInput
    /**
     * Limit how many Instancias to delete.
     */
    limit?: number
  }

  /**
   * Instancia.horarios
   */
  export type Instancia$horariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    where?: HorarioWhereInput
    orderBy?: HorarioOrderByWithRelationInput | HorarioOrderByWithRelationInput[]
    cursor?: HorarioWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HorarioScalarFieldEnum | HorarioScalarFieldEnum[]
  }

  /**
   * Instancia without action
   */
  export type InstanciaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
  }


  /**
   * Model Horario
   */

  export type AggregateHorario = {
    _count: HorarioCountAggregateOutputType | null
    _avg: HorarioAvgAggregateOutputType | null
    _sum: HorarioSumAggregateOutputType | null
    _min: HorarioMinAggregateOutputType | null
    _max: HorarioMaxAggregateOutputType | null
  }

  export type HorarioAvgAggregateOutputType = {
    id: number | null
  }

  export type HorarioSumAggregateOutputType = {
    id: number | null
  }

  export type HorarioMinAggregateOutputType = {
    id: number | null
    diaDaSemana: string | null
    inicio: string | null
    fim: string | null
  }

  export type HorarioMaxAggregateOutputType = {
    id: number | null
    diaDaSemana: string | null
    inicio: string | null
    fim: string | null
  }

  export type HorarioCountAggregateOutputType = {
    id: number
    diaDaSemana: number
    inicio: number
    fim: number
    _all: number
  }


  export type HorarioAvgAggregateInputType = {
    id?: true
  }

  export type HorarioSumAggregateInputType = {
    id?: true
  }

  export type HorarioMinAggregateInputType = {
    id?: true
    diaDaSemana?: true
    inicio?: true
    fim?: true
  }

  export type HorarioMaxAggregateInputType = {
    id?: true
    diaDaSemana?: true
    inicio?: true
    fim?: true
  }

  export type HorarioCountAggregateInputType = {
    id?: true
    diaDaSemana?: true
    inicio?: true
    fim?: true
    _all?: true
  }

  export type HorarioAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Horario to aggregate.
     */
    where?: HorarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Horarios to fetch.
     */
    orderBy?: HorarioOrderByWithRelationInput | HorarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HorarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Horarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Horarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Horarios
    **/
    _count?: true | HorarioCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HorarioAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HorarioSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HorarioMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HorarioMaxAggregateInputType
  }

  export type GetHorarioAggregateType<T extends HorarioAggregateArgs> = {
        [P in keyof T & keyof AggregateHorario]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHorario[P]>
      : GetScalarType<T[P], AggregateHorario[P]>
  }




  export type HorarioGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HorarioWhereInput
    orderBy?: HorarioOrderByWithAggregationInput | HorarioOrderByWithAggregationInput[]
    by: HorarioScalarFieldEnum[] | HorarioScalarFieldEnum
    having?: HorarioScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HorarioCountAggregateInputType | true
    _avg?: HorarioAvgAggregateInputType
    _sum?: HorarioSumAggregateInputType
    _min?: HorarioMinAggregateInputType
    _max?: HorarioMaxAggregateInputType
  }

  export type HorarioGroupByOutputType = {
    id: number
    diaDaSemana: string
    inicio: string
    fim: string
    _count: HorarioCountAggregateOutputType | null
    _avg: HorarioAvgAggregateOutputType | null
    _sum: HorarioSumAggregateOutputType | null
    _min: HorarioMinAggregateOutputType | null
    _max: HorarioMaxAggregateOutputType | null
  }

  type GetHorarioGroupByPayload<T extends HorarioGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HorarioGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HorarioGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HorarioGroupByOutputType[P]>
            : GetScalarType<T[P], HorarioGroupByOutputType[P]>
        }
      >
    >


  export type HorarioSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    diaDaSemana?: boolean
    inicio?: boolean
    fim?: boolean
    instancias?: boolean | Horario$instanciasArgs<ExtArgs>
    _count?: boolean | HorarioCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["horario"]>

  export type HorarioSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    diaDaSemana?: boolean
    inicio?: boolean
    fim?: boolean
  }, ExtArgs["result"]["horario"]>

  export type HorarioSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    diaDaSemana?: boolean
    inicio?: boolean
    fim?: boolean
  }, ExtArgs["result"]["horario"]>

  export type HorarioSelectScalar = {
    id?: boolean
    diaDaSemana?: boolean
    inicio?: boolean
    fim?: boolean
  }

  export type HorarioOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "diaDaSemana" | "inicio" | "fim", ExtArgs["result"]["horario"]>
  export type HorarioInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instancias?: boolean | Horario$instanciasArgs<ExtArgs>
    _count?: boolean | HorarioCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type HorarioIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type HorarioIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $HorarioPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Horario"
    objects: {
      instancias: Prisma.$InstanciaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      diaDaSemana: string
      inicio: string
      fim: string
    }, ExtArgs["result"]["horario"]>
    composites: {}
  }

  type HorarioGetPayload<S extends boolean | null | undefined | HorarioDefaultArgs> = $Result.GetResult<Prisma.$HorarioPayload, S>

  type HorarioCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HorarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HorarioCountAggregateInputType | true
    }

  export interface HorarioDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Horario'], meta: { name: 'Horario' } }
    /**
     * Find zero or one Horario that matches the filter.
     * @param {HorarioFindUniqueArgs} args - Arguments to find a Horario
     * @example
     * // Get one Horario
     * const horario = await prisma.horario.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HorarioFindUniqueArgs>(args: SelectSubset<T, HorarioFindUniqueArgs<ExtArgs>>): Prisma__HorarioClient<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Horario that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HorarioFindUniqueOrThrowArgs} args - Arguments to find a Horario
     * @example
     * // Get one Horario
     * const horario = await prisma.horario.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HorarioFindUniqueOrThrowArgs>(args: SelectSubset<T, HorarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HorarioClient<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Horario that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HorarioFindFirstArgs} args - Arguments to find a Horario
     * @example
     * // Get one Horario
     * const horario = await prisma.horario.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HorarioFindFirstArgs>(args?: SelectSubset<T, HorarioFindFirstArgs<ExtArgs>>): Prisma__HorarioClient<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Horario that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HorarioFindFirstOrThrowArgs} args - Arguments to find a Horario
     * @example
     * // Get one Horario
     * const horario = await prisma.horario.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HorarioFindFirstOrThrowArgs>(args?: SelectSubset<T, HorarioFindFirstOrThrowArgs<ExtArgs>>): Prisma__HorarioClient<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Horarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HorarioFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Horarios
     * const horarios = await prisma.horario.findMany()
     * 
     * // Get first 10 Horarios
     * const horarios = await prisma.horario.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const horarioWithIdOnly = await prisma.horario.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HorarioFindManyArgs>(args?: SelectSubset<T, HorarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Horario.
     * @param {HorarioCreateArgs} args - Arguments to create a Horario.
     * @example
     * // Create one Horario
     * const Horario = await prisma.horario.create({
     *   data: {
     *     // ... data to create a Horario
     *   }
     * })
     * 
     */
    create<T extends HorarioCreateArgs>(args: SelectSubset<T, HorarioCreateArgs<ExtArgs>>): Prisma__HorarioClient<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Horarios.
     * @param {HorarioCreateManyArgs} args - Arguments to create many Horarios.
     * @example
     * // Create many Horarios
     * const horario = await prisma.horario.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HorarioCreateManyArgs>(args?: SelectSubset<T, HorarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Horarios and returns the data saved in the database.
     * @param {HorarioCreateManyAndReturnArgs} args - Arguments to create many Horarios.
     * @example
     * // Create many Horarios
     * const horario = await prisma.horario.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Horarios and only return the `id`
     * const horarioWithIdOnly = await prisma.horario.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HorarioCreateManyAndReturnArgs>(args?: SelectSubset<T, HorarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Horario.
     * @param {HorarioDeleteArgs} args - Arguments to delete one Horario.
     * @example
     * // Delete one Horario
     * const Horario = await prisma.horario.delete({
     *   where: {
     *     // ... filter to delete one Horario
     *   }
     * })
     * 
     */
    delete<T extends HorarioDeleteArgs>(args: SelectSubset<T, HorarioDeleteArgs<ExtArgs>>): Prisma__HorarioClient<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Horario.
     * @param {HorarioUpdateArgs} args - Arguments to update one Horario.
     * @example
     * // Update one Horario
     * const horario = await prisma.horario.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HorarioUpdateArgs>(args: SelectSubset<T, HorarioUpdateArgs<ExtArgs>>): Prisma__HorarioClient<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Horarios.
     * @param {HorarioDeleteManyArgs} args - Arguments to filter Horarios to delete.
     * @example
     * // Delete a few Horarios
     * const { count } = await prisma.horario.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HorarioDeleteManyArgs>(args?: SelectSubset<T, HorarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Horarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HorarioUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Horarios
     * const horario = await prisma.horario.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HorarioUpdateManyArgs>(args: SelectSubset<T, HorarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Horarios and returns the data updated in the database.
     * @param {HorarioUpdateManyAndReturnArgs} args - Arguments to update many Horarios.
     * @example
     * // Update many Horarios
     * const horario = await prisma.horario.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Horarios and only return the `id`
     * const horarioWithIdOnly = await prisma.horario.updateManyAndReturn({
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
    updateManyAndReturn<T extends HorarioUpdateManyAndReturnArgs>(args: SelectSubset<T, HorarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Horario.
     * @param {HorarioUpsertArgs} args - Arguments to update or create a Horario.
     * @example
     * // Update or create a Horario
     * const horario = await prisma.horario.upsert({
     *   create: {
     *     // ... data to create a Horario
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Horario we want to update
     *   }
     * })
     */
    upsert<T extends HorarioUpsertArgs>(args: SelectSubset<T, HorarioUpsertArgs<ExtArgs>>): Prisma__HorarioClient<$Result.GetResult<Prisma.$HorarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Horarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HorarioCountArgs} args - Arguments to filter Horarios to count.
     * @example
     * // Count the number of Horarios
     * const count = await prisma.horario.count({
     *   where: {
     *     // ... the filter for the Horarios we want to count
     *   }
     * })
    **/
    count<T extends HorarioCountArgs>(
      args?: Subset<T, HorarioCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HorarioCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Horario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HorarioAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HorarioAggregateArgs>(args: Subset<T, HorarioAggregateArgs>): Prisma.PrismaPromise<GetHorarioAggregateType<T>>

    /**
     * Group by Horario.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HorarioGroupByArgs} args - Group by arguments.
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
      T extends HorarioGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HorarioGroupByArgs['orderBy'] }
        : { orderBy?: HorarioGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, HorarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHorarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Horario model
   */
  readonly fields: HorarioFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Horario.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HorarioClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    instancias<T extends Horario$instanciasArgs<ExtArgs> = {}>(args?: Subset<T, Horario$instanciasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InstanciaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Horario model
   */
  interface HorarioFieldRefs {
    readonly id: FieldRef<"Horario", 'Int'>
    readonly diaDaSemana: FieldRef<"Horario", 'String'>
    readonly inicio: FieldRef<"Horario", 'String'>
    readonly fim: FieldRef<"Horario", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Horario findUnique
   */
  export type HorarioFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * Filter, which Horario to fetch.
     */
    where: HorarioWhereUniqueInput
  }

  /**
   * Horario findUniqueOrThrow
   */
  export type HorarioFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * Filter, which Horario to fetch.
     */
    where: HorarioWhereUniqueInput
  }

  /**
   * Horario findFirst
   */
  export type HorarioFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * Filter, which Horario to fetch.
     */
    where?: HorarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Horarios to fetch.
     */
    orderBy?: HorarioOrderByWithRelationInput | HorarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Horarios.
     */
    cursor?: HorarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Horarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Horarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Horarios.
     */
    distinct?: HorarioScalarFieldEnum | HorarioScalarFieldEnum[]
  }

  /**
   * Horario findFirstOrThrow
   */
  export type HorarioFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * Filter, which Horario to fetch.
     */
    where?: HorarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Horarios to fetch.
     */
    orderBy?: HorarioOrderByWithRelationInput | HorarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Horarios.
     */
    cursor?: HorarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Horarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Horarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Horarios.
     */
    distinct?: HorarioScalarFieldEnum | HorarioScalarFieldEnum[]
  }

  /**
   * Horario findMany
   */
  export type HorarioFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * Filter, which Horarios to fetch.
     */
    where?: HorarioWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Horarios to fetch.
     */
    orderBy?: HorarioOrderByWithRelationInput | HorarioOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Horarios.
     */
    cursor?: HorarioWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Horarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Horarios.
     */
    skip?: number
    distinct?: HorarioScalarFieldEnum | HorarioScalarFieldEnum[]
  }

  /**
   * Horario create
   */
  export type HorarioCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * The data needed to create a Horario.
     */
    data: XOR<HorarioCreateInput, HorarioUncheckedCreateInput>
  }

  /**
   * Horario createMany
   */
  export type HorarioCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Horarios.
     */
    data: HorarioCreateManyInput | HorarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Horario createManyAndReturn
   */
  export type HorarioCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * The data used to create many Horarios.
     */
    data: HorarioCreateManyInput | HorarioCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Horario update
   */
  export type HorarioUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * The data needed to update a Horario.
     */
    data: XOR<HorarioUpdateInput, HorarioUncheckedUpdateInput>
    /**
     * Choose, which Horario to update.
     */
    where: HorarioWhereUniqueInput
  }

  /**
   * Horario updateMany
   */
  export type HorarioUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Horarios.
     */
    data: XOR<HorarioUpdateManyMutationInput, HorarioUncheckedUpdateManyInput>
    /**
     * Filter which Horarios to update
     */
    where?: HorarioWhereInput
    /**
     * Limit how many Horarios to update.
     */
    limit?: number
  }

  /**
   * Horario updateManyAndReturn
   */
  export type HorarioUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * The data used to update Horarios.
     */
    data: XOR<HorarioUpdateManyMutationInput, HorarioUncheckedUpdateManyInput>
    /**
     * Filter which Horarios to update
     */
    where?: HorarioWhereInput
    /**
     * Limit how many Horarios to update.
     */
    limit?: number
  }

  /**
   * Horario upsert
   */
  export type HorarioUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * The filter to search for the Horario to update in case it exists.
     */
    where: HorarioWhereUniqueInput
    /**
     * In case the Horario found by the `where` argument doesn't exist, create a new Horario with this data.
     */
    create: XOR<HorarioCreateInput, HorarioUncheckedCreateInput>
    /**
     * In case the Horario was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HorarioUpdateInput, HorarioUncheckedUpdateInput>
  }

  /**
   * Horario delete
   */
  export type HorarioDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
    /**
     * Filter which Horario to delete.
     */
    where: HorarioWhereUniqueInput
  }

  /**
   * Horario deleteMany
   */
  export type HorarioDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Horarios to delete
     */
    where?: HorarioWhereInput
    /**
     * Limit how many Horarios to delete.
     */
    limit?: number
  }

  /**
   * Horario.instancias
   */
  export type Horario$instanciasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Instancia
     */
    select?: InstanciaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Instancia
     */
    omit?: InstanciaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InstanciaInclude<ExtArgs> | null
    where?: InstanciaWhereInput
    orderBy?: InstanciaOrderByWithRelationInput | InstanciaOrderByWithRelationInput[]
    cursor?: InstanciaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InstanciaScalarFieldEnum | InstanciaScalarFieldEnum[]
  }

  /**
   * Horario without action
   */
  export type HorarioDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Horario
     */
    select?: HorarioSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Horario
     */
    omit?: HorarioOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HorarioInclude<ExtArgs> | null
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


  export const MateriaScalarFieldEnum: {
    id: 'id',
    nome: 'nome',
    codigo: 'codigo',
    estrutura: 'estrutura',
    cursoCodigo: 'cursoCodigo'
  };

  export type MateriaScalarFieldEnum = (typeof MateriaScalarFieldEnum)[keyof typeof MateriaScalarFieldEnum]


  export const EquivalenteScalarFieldEnum: {
    materiaBaseId: 'materiaBaseId',
    materiaEquivalenteId: 'materiaEquivalenteId'
  };

  export type EquivalenteScalarFieldEnum = (typeof EquivalenteScalarFieldEnum)[keyof typeof EquivalenteScalarFieldEnum]


  export const CursoScalarFieldEnum: {
    nome: 'nome',
    campus: 'campus',
    codigo: 'codigo'
  };

  export type CursoScalarFieldEnum = (typeof CursoScalarFieldEnum)[keyof typeof CursoScalarFieldEnum]


  export const InstanciaScalarFieldEnum: {
    id: 'id',
    periodo: 'periodo',
    turma: 'turma',
    professor: 'professor',
    salas: 'salas',
    semestre: 'semestre',
    vagasRestantes: 'vagasRestantes',
    vagasOfertadas: 'vagasOfertadas',
    materiaId: 'materiaId'
  };

  export type InstanciaScalarFieldEnum = (typeof InstanciaScalarFieldEnum)[keyof typeof InstanciaScalarFieldEnum]


  export const HorarioScalarFieldEnum: {
    id: 'id',
    diaDaSemana: 'diaDaSemana',
    inicio: 'inicio',
    fim: 'fim'
  };

  export type HorarioScalarFieldEnum = (typeof HorarioScalarFieldEnum)[keyof typeof HorarioScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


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


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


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


  export type MateriaWhereInput = {
    AND?: MateriaWhereInput | MateriaWhereInput[]
    OR?: MateriaWhereInput[]
    NOT?: MateriaWhereInput | MateriaWhereInput[]
    id?: IntFilter<"Materia"> | number
    nome?: StringFilter<"Materia"> | string
    codigo?: StringFilter<"Materia"> | string
    estrutura?: StringFilter<"Materia"> | string
    cursoCodigo?: StringFilter<"Materia"> | string
    equivalentes?: EquivalenteListRelationFilter
    iquivalentesDe?: EquivalenteListRelationFilter
    instancias?: InstanciaListRelationFilter
    curso?: XOR<CursoScalarRelationFilter, CursoWhereInput>
  }

  export type MateriaOrderByWithRelationInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    estrutura?: SortOrder
    cursoCodigo?: SortOrder
    equivalentes?: EquivalenteOrderByRelationAggregateInput
    iquivalentesDe?: EquivalenteOrderByRelationAggregateInput
    instancias?: InstanciaOrderByRelationAggregateInput
    curso?: CursoOrderByWithRelationInput
  }

  export type MateriaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    nome_estrutura_cursoCodigo?: MateriaNomeEstruturaCursoCodigoCompoundUniqueInput
    AND?: MateriaWhereInput | MateriaWhereInput[]
    OR?: MateriaWhereInput[]
    NOT?: MateriaWhereInput | MateriaWhereInput[]
    nome?: StringFilter<"Materia"> | string
    codigo?: StringFilter<"Materia"> | string
    estrutura?: StringFilter<"Materia"> | string
    cursoCodigo?: StringFilter<"Materia"> | string
    equivalentes?: EquivalenteListRelationFilter
    iquivalentesDe?: EquivalenteListRelationFilter
    instancias?: InstanciaListRelationFilter
    curso?: XOR<CursoScalarRelationFilter, CursoWhereInput>
  }, "id" | "nome_estrutura_cursoCodigo">

  export type MateriaOrderByWithAggregationInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    estrutura?: SortOrder
    cursoCodigo?: SortOrder
    _count?: MateriaCountOrderByAggregateInput
    _avg?: MateriaAvgOrderByAggregateInput
    _max?: MateriaMaxOrderByAggregateInput
    _min?: MateriaMinOrderByAggregateInput
    _sum?: MateriaSumOrderByAggregateInput
  }

  export type MateriaScalarWhereWithAggregatesInput = {
    AND?: MateriaScalarWhereWithAggregatesInput | MateriaScalarWhereWithAggregatesInput[]
    OR?: MateriaScalarWhereWithAggregatesInput[]
    NOT?: MateriaScalarWhereWithAggregatesInput | MateriaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Materia"> | number
    nome?: StringWithAggregatesFilter<"Materia"> | string
    codigo?: StringWithAggregatesFilter<"Materia"> | string
    estrutura?: StringWithAggregatesFilter<"Materia"> | string
    cursoCodigo?: StringWithAggregatesFilter<"Materia"> | string
  }

  export type EquivalenteWhereInput = {
    AND?: EquivalenteWhereInput | EquivalenteWhereInput[]
    OR?: EquivalenteWhereInput[]
    NOT?: EquivalenteWhereInput | EquivalenteWhereInput[]
    materiaBaseId?: IntFilter<"Equivalente"> | number
    materiaEquivalenteId?: IntFilter<"Equivalente"> | number
    materiaBase?: XOR<MateriaScalarRelationFilter, MateriaWhereInput>
    materiaEquivalente?: XOR<MateriaScalarRelationFilter, MateriaWhereInput>
  }

  export type EquivalenteOrderByWithRelationInput = {
    materiaBaseId?: SortOrder
    materiaEquivalenteId?: SortOrder
    materiaBase?: MateriaOrderByWithRelationInput
    materiaEquivalente?: MateriaOrderByWithRelationInput
  }

  export type EquivalenteWhereUniqueInput = Prisma.AtLeast<{
    materiaBaseId_materiaEquivalenteId?: EquivalenteMateriaBaseIdMateriaEquivalenteIdCompoundUniqueInput
    AND?: EquivalenteWhereInput | EquivalenteWhereInput[]
    OR?: EquivalenteWhereInput[]
    NOT?: EquivalenteWhereInput | EquivalenteWhereInput[]
    materiaBaseId?: IntFilter<"Equivalente"> | number
    materiaEquivalenteId?: IntFilter<"Equivalente"> | number
    materiaBase?: XOR<MateriaScalarRelationFilter, MateriaWhereInput>
    materiaEquivalente?: XOR<MateriaScalarRelationFilter, MateriaWhereInput>
  }, "materiaBaseId_materiaEquivalenteId">

  export type EquivalenteOrderByWithAggregationInput = {
    materiaBaseId?: SortOrder
    materiaEquivalenteId?: SortOrder
    _count?: EquivalenteCountOrderByAggregateInput
    _avg?: EquivalenteAvgOrderByAggregateInput
    _max?: EquivalenteMaxOrderByAggregateInput
    _min?: EquivalenteMinOrderByAggregateInput
    _sum?: EquivalenteSumOrderByAggregateInput
  }

  export type EquivalenteScalarWhereWithAggregatesInput = {
    AND?: EquivalenteScalarWhereWithAggregatesInput | EquivalenteScalarWhereWithAggregatesInput[]
    OR?: EquivalenteScalarWhereWithAggregatesInput[]
    NOT?: EquivalenteScalarWhereWithAggregatesInput | EquivalenteScalarWhereWithAggregatesInput[]
    materiaBaseId?: IntWithAggregatesFilter<"Equivalente"> | number
    materiaEquivalenteId?: IntWithAggregatesFilter<"Equivalente"> | number
  }

  export type CursoWhereInput = {
    AND?: CursoWhereInput | CursoWhereInput[]
    OR?: CursoWhereInput[]
    NOT?: CursoWhereInput | CursoWhereInput[]
    nome?: StringFilter<"Curso"> | string
    campus?: StringFilter<"Curso"> | string
    codigo?: StringFilter<"Curso"> | string
    materias?: MateriaListRelationFilter
  }

  export type CursoOrderByWithRelationInput = {
    nome?: SortOrder
    campus?: SortOrder
    codigo?: SortOrder
    materias?: MateriaOrderByRelationAggregateInput
  }

  export type CursoWhereUniqueInput = Prisma.AtLeast<{
    codigo?: string
    AND?: CursoWhereInput | CursoWhereInput[]
    OR?: CursoWhereInput[]
    NOT?: CursoWhereInput | CursoWhereInput[]
    nome?: StringFilter<"Curso"> | string
    campus?: StringFilter<"Curso"> | string
    materias?: MateriaListRelationFilter
  }, "codigo">

  export type CursoOrderByWithAggregationInput = {
    nome?: SortOrder
    campus?: SortOrder
    codigo?: SortOrder
    _count?: CursoCountOrderByAggregateInput
    _max?: CursoMaxOrderByAggregateInput
    _min?: CursoMinOrderByAggregateInput
  }

  export type CursoScalarWhereWithAggregatesInput = {
    AND?: CursoScalarWhereWithAggregatesInput | CursoScalarWhereWithAggregatesInput[]
    OR?: CursoScalarWhereWithAggregatesInput[]
    NOT?: CursoScalarWhereWithAggregatesInput | CursoScalarWhereWithAggregatesInput[]
    nome?: StringWithAggregatesFilter<"Curso"> | string
    campus?: StringWithAggregatesFilter<"Curso"> | string
    codigo?: StringWithAggregatesFilter<"Curso"> | string
  }

  export type InstanciaWhereInput = {
    AND?: InstanciaWhereInput | InstanciaWhereInput[]
    OR?: InstanciaWhereInput[]
    NOT?: InstanciaWhereInput | InstanciaWhereInput[]
    id?: IntFilter<"Instancia"> | number
    periodo?: StringFilter<"Instancia"> | string
    turma?: StringFilter<"Instancia"> | string
    professor?: StringFilter<"Instancia"> | string
    salas?: StringFilter<"Instancia"> | string
    semestre?: IntNullableFilter<"Instancia"> | number | null
    vagasRestantes?: IntFilter<"Instancia"> | number
    vagasOfertadas?: IntFilter<"Instancia"> | number
    materiaId?: IntFilter<"Instancia"> | number
    materia?: XOR<MateriaScalarRelationFilter, MateriaWhereInput>
    horarios?: HorarioListRelationFilter
  }

  export type InstanciaOrderByWithRelationInput = {
    id?: SortOrder
    periodo?: SortOrder
    turma?: SortOrder
    professor?: SortOrder
    salas?: SortOrder
    semestre?: SortOrderInput | SortOrder
    vagasRestantes?: SortOrder
    vagasOfertadas?: SortOrder
    materiaId?: SortOrder
    materia?: MateriaOrderByWithRelationInput
    horarios?: HorarioOrderByRelationAggregateInput
  }

  export type InstanciaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    periodo_turma_materiaId?: InstanciaPeriodoTurmaMateriaIdCompoundUniqueInput
    AND?: InstanciaWhereInput | InstanciaWhereInput[]
    OR?: InstanciaWhereInput[]
    NOT?: InstanciaWhereInput | InstanciaWhereInput[]
    periodo?: StringFilter<"Instancia"> | string
    turma?: StringFilter<"Instancia"> | string
    professor?: StringFilter<"Instancia"> | string
    salas?: StringFilter<"Instancia"> | string
    semestre?: IntNullableFilter<"Instancia"> | number | null
    vagasRestantes?: IntFilter<"Instancia"> | number
    vagasOfertadas?: IntFilter<"Instancia"> | number
    materiaId?: IntFilter<"Instancia"> | number
    materia?: XOR<MateriaScalarRelationFilter, MateriaWhereInput>
    horarios?: HorarioListRelationFilter
  }, "id" | "periodo_turma_materiaId">

  export type InstanciaOrderByWithAggregationInput = {
    id?: SortOrder
    periodo?: SortOrder
    turma?: SortOrder
    professor?: SortOrder
    salas?: SortOrder
    semestre?: SortOrderInput | SortOrder
    vagasRestantes?: SortOrder
    vagasOfertadas?: SortOrder
    materiaId?: SortOrder
    _count?: InstanciaCountOrderByAggregateInput
    _avg?: InstanciaAvgOrderByAggregateInput
    _max?: InstanciaMaxOrderByAggregateInput
    _min?: InstanciaMinOrderByAggregateInput
    _sum?: InstanciaSumOrderByAggregateInput
  }

  export type InstanciaScalarWhereWithAggregatesInput = {
    AND?: InstanciaScalarWhereWithAggregatesInput | InstanciaScalarWhereWithAggregatesInput[]
    OR?: InstanciaScalarWhereWithAggregatesInput[]
    NOT?: InstanciaScalarWhereWithAggregatesInput | InstanciaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Instancia"> | number
    periodo?: StringWithAggregatesFilter<"Instancia"> | string
    turma?: StringWithAggregatesFilter<"Instancia"> | string
    professor?: StringWithAggregatesFilter<"Instancia"> | string
    salas?: StringWithAggregatesFilter<"Instancia"> | string
    semestre?: IntNullableWithAggregatesFilter<"Instancia"> | number | null
    vagasRestantes?: IntWithAggregatesFilter<"Instancia"> | number
    vagasOfertadas?: IntWithAggregatesFilter<"Instancia"> | number
    materiaId?: IntWithAggregatesFilter<"Instancia"> | number
  }

  export type HorarioWhereInput = {
    AND?: HorarioWhereInput | HorarioWhereInput[]
    OR?: HorarioWhereInput[]
    NOT?: HorarioWhereInput | HorarioWhereInput[]
    id?: IntFilter<"Horario"> | number
    diaDaSemana?: StringFilter<"Horario"> | string
    inicio?: StringFilter<"Horario"> | string
    fim?: StringFilter<"Horario"> | string
    instancias?: InstanciaListRelationFilter
  }

  export type HorarioOrderByWithRelationInput = {
    id?: SortOrder
    diaDaSemana?: SortOrder
    inicio?: SortOrder
    fim?: SortOrder
    instancias?: InstanciaOrderByRelationAggregateInput
  }

  export type HorarioWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    diaDaSemana_inicio_fim?: HorarioDiaDaSemanaInicioFimCompoundUniqueInput
    AND?: HorarioWhereInput | HorarioWhereInput[]
    OR?: HorarioWhereInput[]
    NOT?: HorarioWhereInput | HorarioWhereInput[]
    diaDaSemana?: StringFilter<"Horario"> | string
    inicio?: StringFilter<"Horario"> | string
    fim?: StringFilter<"Horario"> | string
    instancias?: InstanciaListRelationFilter
  }, "id" | "diaDaSemana_inicio_fim">

  export type HorarioOrderByWithAggregationInput = {
    id?: SortOrder
    diaDaSemana?: SortOrder
    inicio?: SortOrder
    fim?: SortOrder
    _count?: HorarioCountOrderByAggregateInput
    _avg?: HorarioAvgOrderByAggregateInput
    _max?: HorarioMaxOrderByAggregateInput
    _min?: HorarioMinOrderByAggregateInput
    _sum?: HorarioSumOrderByAggregateInput
  }

  export type HorarioScalarWhereWithAggregatesInput = {
    AND?: HorarioScalarWhereWithAggregatesInput | HorarioScalarWhereWithAggregatesInput[]
    OR?: HorarioScalarWhereWithAggregatesInput[]
    NOT?: HorarioScalarWhereWithAggregatesInput | HorarioScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Horario"> | number
    diaDaSemana?: StringWithAggregatesFilter<"Horario"> | string
    inicio?: StringWithAggregatesFilter<"Horario"> | string
    fim?: StringWithAggregatesFilter<"Horario"> | string
  }

  export type MateriaCreateInput = {
    nome: string
    codigo: string
    estrutura: string
    equivalentes?: EquivalenteCreateNestedManyWithoutMateriaBaseInput
    iquivalentesDe?: EquivalenteCreateNestedManyWithoutMateriaEquivalenteInput
    instancias?: InstanciaCreateNestedManyWithoutMateriaInput
    curso: CursoCreateNestedOneWithoutMateriasInput
  }

  export type MateriaUncheckedCreateInput = {
    id?: number
    nome: string
    codigo: string
    estrutura: string
    cursoCodigo: string
    equivalentes?: EquivalenteUncheckedCreateNestedManyWithoutMateriaBaseInput
    iquivalentesDe?: EquivalenteUncheckedCreateNestedManyWithoutMateriaEquivalenteInput
    instancias?: InstanciaUncheckedCreateNestedManyWithoutMateriaInput
  }

  export type MateriaUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    equivalentes?: EquivalenteUpdateManyWithoutMateriaBaseNestedInput
    iquivalentesDe?: EquivalenteUpdateManyWithoutMateriaEquivalenteNestedInput
    instancias?: InstanciaUpdateManyWithoutMateriaNestedInput
    curso?: CursoUpdateOneRequiredWithoutMateriasNestedInput
  }

  export type MateriaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    cursoCodigo?: StringFieldUpdateOperationsInput | string
    equivalentes?: EquivalenteUncheckedUpdateManyWithoutMateriaBaseNestedInput
    iquivalentesDe?: EquivalenteUncheckedUpdateManyWithoutMateriaEquivalenteNestedInput
    instancias?: InstanciaUncheckedUpdateManyWithoutMateriaNestedInput
  }

  export type MateriaCreateManyInput = {
    id?: number
    nome: string
    codigo: string
    estrutura: string
    cursoCodigo: string
  }

  export type MateriaUpdateManyMutationInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
  }

  export type MateriaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    cursoCodigo?: StringFieldUpdateOperationsInput | string
  }

  export type EquivalenteCreateInput = {
    materiaBase: MateriaCreateNestedOneWithoutEquivalentesInput
    materiaEquivalente: MateriaCreateNestedOneWithoutIquivalentesDeInput
  }

  export type EquivalenteUncheckedCreateInput = {
    materiaBaseId: number
    materiaEquivalenteId: number
  }

  export type EquivalenteUpdateInput = {
    materiaBase?: MateriaUpdateOneRequiredWithoutEquivalentesNestedInput
    materiaEquivalente?: MateriaUpdateOneRequiredWithoutIquivalentesDeNestedInput
  }

  export type EquivalenteUncheckedUpdateInput = {
    materiaBaseId?: IntFieldUpdateOperationsInput | number
    materiaEquivalenteId?: IntFieldUpdateOperationsInput | number
  }

  export type EquivalenteCreateManyInput = {
    materiaBaseId: number
    materiaEquivalenteId: number
  }

  export type EquivalenteUpdateManyMutationInput = {

  }

  export type EquivalenteUncheckedUpdateManyInput = {
    materiaBaseId?: IntFieldUpdateOperationsInput | number
    materiaEquivalenteId?: IntFieldUpdateOperationsInput | number
  }

  export type CursoCreateInput = {
    nome: string
    campus: string
    codigo: string
    materias?: MateriaCreateNestedManyWithoutCursoInput
  }

  export type CursoUncheckedCreateInput = {
    nome: string
    campus: string
    codigo: string
    materias?: MateriaUncheckedCreateNestedManyWithoutCursoInput
  }

  export type CursoUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    materias?: MateriaUpdateManyWithoutCursoNestedInput
  }

  export type CursoUncheckedUpdateInput = {
    nome?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    materias?: MateriaUncheckedUpdateManyWithoutCursoNestedInput
  }

  export type CursoCreateManyInput = {
    nome: string
    campus: string
    codigo: string
  }

  export type CursoUpdateManyMutationInput = {
    nome?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
  }

  export type CursoUncheckedUpdateManyInput = {
    nome?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
  }

  export type InstanciaCreateInput = {
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre?: number | null
    vagasRestantes: number
    vagasOfertadas: number
    materia: MateriaCreateNestedOneWithoutInstanciasInput
    horarios?: HorarioCreateNestedManyWithoutInstanciasInput
  }

  export type InstanciaUncheckedCreateInput = {
    id?: number
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre?: number | null
    vagasRestantes: number
    vagasOfertadas: number
    materiaId: number
    horarios?: HorarioUncheckedCreateNestedManyWithoutInstanciasInput
  }

  export type InstanciaUpdateInput = {
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
    materia?: MateriaUpdateOneRequiredWithoutInstanciasNestedInput
    horarios?: HorarioUpdateManyWithoutInstanciasNestedInput
  }

  export type InstanciaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
    materiaId?: IntFieldUpdateOperationsInput | number
    horarios?: HorarioUncheckedUpdateManyWithoutInstanciasNestedInput
  }

  export type InstanciaCreateManyInput = {
    id?: number
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre?: number | null
    vagasRestantes: number
    vagasOfertadas: number
    materiaId: number
  }

  export type InstanciaUpdateManyMutationInput = {
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
  }

  export type InstanciaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
    materiaId?: IntFieldUpdateOperationsInput | number
  }

  export type HorarioCreateInput = {
    diaDaSemana: string
    inicio: string
    fim: string
    instancias?: InstanciaCreateNestedManyWithoutHorariosInput
  }

  export type HorarioUncheckedCreateInput = {
    id?: number
    diaDaSemana: string
    inicio: string
    fim: string
    instancias?: InstanciaUncheckedCreateNestedManyWithoutHorariosInput
  }

  export type HorarioUpdateInput = {
    diaDaSemana?: StringFieldUpdateOperationsInput | string
    inicio?: StringFieldUpdateOperationsInput | string
    fim?: StringFieldUpdateOperationsInput | string
    instancias?: InstanciaUpdateManyWithoutHorariosNestedInput
  }

  export type HorarioUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    diaDaSemana?: StringFieldUpdateOperationsInput | string
    inicio?: StringFieldUpdateOperationsInput | string
    fim?: StringFieldUpdateOperationsInput | string
    instancias?: InstanciaUncheckedUpdateManyWithoutHorariosNestedInput
  }

  export type HorarioCreateManyInput = {
    id?: number
    diaDaSemana: string
    inicio: string
    fim: string
  }

  export type HorarioUpdateManyMutationInput = {
    diaDaSemana?: StringFieldUpdateOperationsInput | string
    inicio?: StringFieldUpdateOperationsInput | string
    fim?: StringFieldUpdateOperationsInput | string
  }

  export type HorarioUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    diaDaSemana?: StringFieldUpdateOperationsInput | string
    inicio?: StringFieldUpdateOperationsInput | string
    fim?: StringFieldUpdateOperationsInput | string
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

  export type EquivalenteListRelationFilter = {
    every?: EquivalenteWhereInput
    some?: EquivalenteWhereInput
    none?: EquivalenteWhereInput
  }

  export type InstanciaListRelationFilter = {
    every?: InstanciaWhereInput
    some?: InstanciaWhereInput
    none?: InstanciaWhereInput
  }

  export type CursoScalarRelationFilter = {
    is?: CursoWhereInput
    isNot?: CursoWhereInput
  }

  export type EquivalenteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InstanciaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MateriaNomeEstruturaCursoCodigoCompoundUniqueInput = {
    nome: string
    estrutura: string
    cursoCodigo: string
  }

  export type MateriaCountOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    estrutura?: SortOrder
    cursoCodigo?: SortOrder
  }

  export type MateriaAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type MateriaMaxOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    estrutura?: SortOrder
    cursoCodigo?: SortOrder
  }

  export type MateriaMinOrderByAggregateInput = {
    id?: SortOrder
    nome?: SortOrder
    codigo?: SortOrder
    estrutura?: SortOrder
    cursoCodigo?: SortOrder
  }

  export type MateriaSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type MateriaScalarRelationFilter = {
    is?: MateriaWhereInput
    isNot?: MateriaWhereInput
  }

  export type EquivalenteMateriaBaseIdMateriaEquivalenteIdCompoundUniqueInput = {
    materiaBaseId: number
    materiaEquivalenteId: number
  }

  export type EquivalenteCountOrderByAggregateInput = {
    materiaBaseId?: SortOrder
    materiaEquivalenteId?: SortOrder
  }

  export type EquivalenteAvgOrderByAggregateInput = {
    materiaBaseId?: SortOrder
    materiaEquivalenteId?: SortOrder
  }

  export type EquivalenteMaxOrderByAggregateInput = {
    materiaBaseId?: SortOrder
    materiaEquivalenteId?: SortOrder
  }

  export type EquivalenteMinOrderByAggregateInput = {
    materiaBaseId?: SortOrder
    materiaEquivalenteId?: SortOrder
  }

  export type EquivalenteSumOrderByAggregateInput = {
    materiaBaseId?: SortOrder
    materiaEquivalenteId?: SortOrder
  }

  export type MateriaListRelationFilter = {
    every?: MateriaWhereInput
    some?: MateriaWhereInput
    none?: MateriaWhereInput
  }

  export type MateriaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CursoCountOrderByAggregateInput = {
    nome?: SortOrder
    campus?: SortOrder
    codigo?: SortOrder
  }

  export type CursoMaxOrderByAggregateInput = {
    nome?: SortOrder
    campus?: SortOrder
    codigo?: SortOrder
  }

  export type CursoMinOrderByAggregateInput = {
    nome?: SortOrder
    campus?: SortOrder
    codigo?: SortOrder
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

  export type HorarioListRelationFilter = {
    every?: HorarioWhereInput
    some?: HorarioWhereInput
    none?: HorarioWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type HorarioOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InstanciaPeriodoTurmaMateriaIdCompoundUniqueInput = {
    periodo: string
    turma: string
    materiaId: number
  }

  export type InstanciaCountOrderByAggregateInput = {
    id?: SortOrder
    periodo?: SortOrder
    turma?: SortOrder
    professor?: SortOrder
    salas?: SortOrder
    semestre?: SortOrder
    vagasRestantes?: SortOrder
    vagasOfertadas?: SortOrder
    materiaId?: SortOrder
  }

  export type InstanciaAvgOrderByAggregateInput = {
    id?: SortOrder
    semestre?: SortOrder
    vagasRestantes?: SortOrder
    vagasOfertadas?: SortOrder
    materiaId?: SortOrder
  }

  export type InstanciaMaxOrderByAggregateInput = {
    id?: SortOrder
    periodo?: SortOrder
    turma?: SortOrder
    professor?: SortOrder
    salas?: SortOrder
    semestre?: SortOrder
    vagasRestantes?: SortOrder
    vagasOfertadas?: SortOrder
    materiaId?: SortOrder
  }

  export type InstanciaMinOrderByAggregateInput = {
    id?: SortOrder
    periodo?: SortOrder
    turma?: SortOrder
    professor?: SortOrder
    salas?: SortOrder
    semestre?: SortOrder
    vagasRestantes?: SortOrder
    vagasOfertadas?: SortOrder
    materiaId?: SortOrder
  }

  export type InstanciaSumOrderByAggregateInput = {
    id?: SortOrder
    semestre?: SortOrder
    vagasRestantes?: SortOrder
    vagasOfertadas?: SortOrder
    materiaId?: SortOrder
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

  export type HorarioDiaDaSemanaInicioFimCompoundUniqueInput = {
    diaDaSemana: string
    inicio: string
    fim: string
  }

  export type HorarioCountOrderByAggregateInput = {
    id?: SortOrder
    diaDaSemana?: SortOrder
    inicio?: SortOrder
    fim?: SortOrder
  }

  export type HorarioAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type HorarioMaxOrderByAggregateInput = {
    id?: SortOrder
    diaDaSemana?: SortOrder
    inicio?: SortOrder
    fim?: SortOrder
  }

  export type HorarioMinOrderByAggregateInput = {
    id?: SortOrder
    diaDaSemana?: SortOrder
    inicio?: SortOrder
    fim?: SortOrder
  }

  export type HorarioSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type EquivalenteCreateNestedManyWithoutMateriaBaseInput = {
    create?: XOR<EquivalenteCreateWithoutMateriaBaseInput, EquivalenteUncheckedCreateWithoutMateriaBaseInput> | EquivalenteCreateWithoutMateriaBaseInput[] | EquivalenteUncheckedCreateWithoutMateriaBaseInput[]
    connectOrCreate?: EquivalenteCreateOrConnectWithoutMateriaBaseInput | EquivalenteCreateOrConnectWithoutMateriaBaseInput[]
    createMany?: EquivalenteCreateManyMateriaBaseInputEnvelope
    connect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
  }

  export type EquivalenteCreateNestedManyWithoutMateriaEquivalenteInput = {
    create?: XOR<EquivalenteCreateWithoutMateriaEquivalenteInput, EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput> | EquivalenteCreateWithoutMateriaEquivalenteInput[] | EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput[]
    connectOrCreate?: EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput | EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput[]
    createMany?: EquivalenteCreateManyMateriaEquivalenteInputEnvelope
    connect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
  }

  export type InstanciaCreateNestedManyWithoutMateriaInput = {
    create?: XOR<InstanciaCreateWithoutMateriaInput, InstanciaUncheckedCreateWithoutMateriaInput> | InstanciaCreateWithoutMateriaInput[] | InstanciaUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: InstanciaCreateOrConnectWithoutMateriaInput | InstanciaCreateOrConnectWithoutMateriaInput[]
    createMany?: InstanciaCreateManyMateriaInputEnvelope
    connect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
  }

  export type CursoCreateNestedOneWithoutMateriasInput = {
    create?: XOR<CursoCreateWithoutMateriasInput, CursoUncheckedCreateWithoutMateriasInput>
    connectOrCreate?: CursoCreateOrConnectWithoutMateriasInput
    connect?: CursoWhereUniqueInput
  }

  export type EquivalenteUncheckedCreateNestedManyWithoutMateriaBaseInput = {
    create?: XOR<EquivalenteCreateWithoutMateriaBaseInput, EquivalenteUncheckedCreateWithoutMateriaBaseInput> | EquivalenteCreateWithoutMateriaBaseInput[] | EquivalenteUncheckedCreateWithoutMateriaBaseInput[]
    connectOrCreate?: EquivalenteCreateOrConnectWithoutMateriaBaseInput | EquivalenteCreateOrConnectWithoutMateriaBaseInput[]
    createMany?: EquivalenteCreateManyMateriaBaseInputEnvelope
    connect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
  }

  export type EquivalenteUncheckedCreateNestedManyWithoutMateriaEquivalenteInput = {
    create?: XOR<EquivalenteCreateWithoutMateriaEquivalenteInput, EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput> | EquivalenteCreateWithoutMateriaEquivalenteInput[] | EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput[]
    connectOrCreate?: EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput | EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput[]
    createMany?: EquivalenteCreateManyMateriaEquivalenteInputEnvelope
    connect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
  }

  export type InstanciaUncheckedCreateNestedManyWithoutMateriaInput = {
    create?: XOR<InstanciaCreateWithoutMateriaInput, InstanciaUncheckedCreateWithoutMateriaInput> | InstanciaCreateWithoutMateriaInput[] | InstanciaUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: InstanciaCreateOrConnectWithoutMateriaInput | InstanciaCreateOrConnectWithoutMateriaInput[]
    createMany?: InstanciaCreateManyMateriaInputEnvelope
    connect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EquivalenteUpdateManyWithoutMateriaBaseNestedInput = {
    create?: XOR<EquivalenteCreateWithoutMateriaBaseInput, EquivalenteUncheckedCreateWithoutMateriaBaseInput> | EquivalenteCreateWithoutMateriaBaseInput[] | EquivalenteUncheckedCreateWithoutMateriaBaseInput[]
    connectOrCreate?: EquivalenteCreateOrConnectWithoutMateriaBaseInput | EquivalenteCreateOrConnectWithoutMateriaBaseInput[]
    upsert?: EquivalenteUpsertWithWhereUniqueWithoutMateriaBaseInput | EquivalenteUpsertWithWhereUniqueWithoutMateriaBaseInput[]
    createMany?: EquivalenteCreateManyMateriaBaseInputEnvelope
    set?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    disconnect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    delete?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    connect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    update?: EquivalenteUpdateWithWhereUniqueWithoutMateriaBaseInput | EquivalenteUpdateWithWhereUniqueWithoutMateriaBaseInput[]
    updateMany?: EquivalenteUpdateManyWithWhereWithoutMateriaBaseInput | EquivalenteUpdateManyWithWhereWithoutMateriaBaseInput[]
    deleteMany?: EquivalenteScalarWhereInput | EquivalenteScalarWhereInput[]
  }

  export type EquivalenteUpdateManyWithoutMateriaEquivalenteNestedInput = {
    create?: XOR<EquivalenteCreateWithoutMateriaEquivalenteInput, EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput> | EquivalenteCreateWithoutMateriaEquivalenteInput[] | EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput[]
    connectOrCreate?: EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput | EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput[]
    upsert?: EquivalenteUpsertWithWhereUniqueWithoutMateriaEquivalenteInput | EquivalenteUpsertWithWhereUniqueWithoutMateriaEquivalenteInput[]
    createMany?: EquivalenteCreateManyMateriaEquivalenteInputEnvelope
    set?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    disconnect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    delete?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    connect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    update?: EquivalenteUpdateWithWhereUniqueWithoutMateriaEquivalenteInput | EquivalenteUpdateWithWhereUniqueWithoutMateriaEquivalenteInput[]
    updateMany?: EquivalenteUpdateManyWithWhereWithoutMateriaEquivalenteInput | EquivalenteUpdateManyWithWhereWithoutMateriaEquivalenteInput[]
    deleteMany?: EquivalenteScalarWhereInput | EquivalenteScalarWhereInput[]
  }

  export type InstanciaUpdateManyWithoutMateriaNestedInput = {
    create?: XOR<InstanciaCreateWithoutMateriaInput, InstanciaUncheckedCreateWithoutMateriaInput> | InstanciaCreateWithoutMateriaInput[] | InstanciaUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: InstanciaCreateOrConnectWithoutMateriaInput | InstanciaCreateOrConnectWithoutMateriaInput[]
    upsert?: InstanciaUpsertWithWhereUniqueWithoutMateriaInput | InstanciaUpsertWithWhereUniqueWithoutMateriaInput[]
    createMany?: InstanciaCreateManyMateriaInputEnvelope
    set?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    disconnect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    delete?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    connect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    update?: InstanciaUpdateWithWhereUniqueWithoutMateriaInput | InstanciaUpdateWithWhereUniqueWithoutMateriaInput[]
    updateMany?: InstanciaUpdateManyWithWhereWithoutMateriaInput | InstanciaUpdateManyWithWhereWithoutMateriaInput[]
    deleteMany?: InstanciaScalarWhereInput | InstanciaScalarWhereInput[]
  }

  export type CursoUpdateOneRequiredWithoutMateriasNestedInput = {
    create?: XOR<CursoCreateWithoutMateriasInput, CursoUncheckedCreateWithoutMateriasInput>
    connectOrCreate?: CursoCreateOrConnectWithoutMateriasInput
    upsert?: CursoUpsertWithoutMateriasInput
    connect?: CursoWhereUniqueInput
    update?: XOR<XOR<CursoUpdateToOneWithWhereWithoutMateriasInput, CursoUpdateWithoutMateriasInput>, CursoUncheckedUpdateWithoutMateriasInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EquivalenteUncheckedUpdateManyWithoutMateriaBaseNestedInput = {
    create?: XOR<EquivalenteCreateWithoutMateriaBaseInput, EquivalenteUncheckedCreateWithoutMateriaBaseInput> | EquivalenteCreateWithoutMateriaBaseInput[] | EquivalenteUncheckedCreateWithoutMateriaBaseInput[]
    connectOrCreate?: EquivalenteCreateOrConnectWithoutMateriaBaseInput | EquivalenteCreateOrConnectWithoutMateriaBaseInput[]
    upsert?: EquivalenteUpsertWithWhereUniqueWithoutMateriaBaseInput | EquivalenteUpsertWithWhereUniqueWithoutMateriaBaseInput[]
    createMany?: EquivalenteCreateManyMateriaBaseInputEnvelope
    set?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    disconnect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    delete?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    connect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    update?: EquivalenteUpdateWithWhereUniqueWithoutMateriaBaseInput | EquivalenteUpdateWithWhereUniqueWithoutMateriaBaseInput[]
    updateMany?: EquivalenteUpdateManyWithWhereWithoutMateriaBaseInput | EquivalenteUpdateManyWithWhereWithoutMateriaBaseInput[]
    deleteMany?: EquivalenteScalarWhereInput | EquivalenteScalarWhereInput[]
  }

  export type EquivalenteUncheckedUpdateManyWithoutMateriaEquivalenteNestedInput = {
    create?: XOR<EquivalenteCreateWithoutMateriaEquivalenteInput, EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput> | EquivalenteCreateWithoutMateriaEquivalenteInput[] | EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput[]
    connectOrCreate?: EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput | EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput[]
    upsert?: EquivalenteUpsertWithWhereUniqueWithoutMateriaEquivalenteInput | EquivalenteUpsertWithWhereUniqueWithoutMateriaEquivalenteInput[]
    createMany?: EquivalenteCreateManyMateriaEquivalenteInputEnvelope
    set?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    disconnect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    delete?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    connect?: EquivalenteWhereUniqueInput | EquivalenteWhereUniqueInput[]
    update?: EquivalenteUpdateWithWhereUniqueWithoutMateriaEquivalenteInput | EquivalenteUpdateWithWhereUniqueWithoutMateriaEquivalenteInput[]
    updateMany?: EquivalenteUpdateManyWithWhereWithoutMateriaEquivalenteInput | EquivalenteUpdateManyWithWhereWithoutMateriaEquivalenteInput[]
    deleteMany?: EquivalenteScalarWhereInput | EquivalenteScalarWhereInput[]
  }

  export type InstanciaUncheckedUpdateManyWithoutMateriaNestedInput = {
    create?: XOR<InstanciaCreateWithoutMateriaInput, InstanciaUncheckedCreateWithoutMateriaInput> | InstanciaCreateWithoutMateriaInput[] | InstanciaUncheckedCreateWithoutMateriaInput[]
    connectOrCreate?: InstanciaCreateOrConnectWithoutMateriaInput | InstanciaCreateOrConnectWithoutMateriaInput[]
    upsert?: InstanciaUpsertWithWhereUniqueWithoutMateriaInput | InstanciaUpsertWithWhereUniqueWithoutMateriaInput[]
    createMany?: InstanciaCreateManyMateriaInputEnvelope
    set?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    disconnect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    delete?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    connect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    update?: InstanciaUpdateWithWhereUniqueWithoutMateriaInput | InstanciaUpdateWithWhereUniqueWithoutMateriaInput[]
    updateMany?: InstanciaUpdateManyWithWhereWithoutMateriaInput | InstanciaUpdateManyWithWhereWithoutMateriaInput[]
    deleteMany?: InstanciaScalarWhereInput | InstanciaScalarWhereInput[]
  }

  export type MateriaCreateNestedOneWithoutEquivalentesInput = {
    create?: XOR<MateriaCreateWithoutEquivalentesInput, MateriaUncheckedCreateWithoutEquivalentesInput>
    connectOrCreate?: MateriaCreateOrConnectWithoutEquivalentesInput
    connect?: MateriaWhereUniqueInput
  }

  export type MateriaCreateNestedOneWithoutIquivalentesDeInput = {
    create?: XOR<MateriaCreateWithoutIquivalentesDeInput, MateriaUncheckedCreateWithoutIquivalentesDeInput>
    connectOrCreate?: MateriaCreateOrConnectWithoutIquivalentesDeInput
    connect?: MateriaWhereUniqueInput
  }

  export type MateriaUpdateOneRequiredWithoutEquivalentesNestedInput = {
    create?: XOR<MateriaCreateWithoutEquivalentesInput, MateriaUncheckedCreateWithoutEquivalentesInput>
    connectOrCreate?: MateriaCreateOrConnectWithoutEquivalentesInput
    upsert?: MateriaUpsertWithoutEquivalentesInput
    connect?: MateriaWhereUniqueInput
    update?: XOR<XOR<MateriaUpdateToOneWithWhereWithoutEquivalentesInput, MateriaUpdateWithoutEquivalentesInput>, MateriaUncheckedUpdateWithoutEquivalentesInput>
  }

  export type MateriaUpdateOneRequiredWithoutIquivalentesDeNestedInput = {
    create?: XOR<MateriaCreateWithoutIquivalentesDeInput, MateriaUncheckedCreateWithoutIquivalentesDeInput>
    connectOrCreate?: MateriaCreateOrConnectWithoutIquivalentesDeInput
    upsert?: MateriaUpsertWithoutIquivalentesDeInput
    connect?: MateriaWhereUniqueInput
    update?: XOR<XOR<MateriaUpdateToOneWithWhereWithoutIquivalentesDeInput, MateriaUpdateWithoutIquivalentesDeInput>, MateriaUncheckedUpdateWithoutIquivalentesDeInput>
  }

  export type MateriaCreateNestedManyWithoutCursoInput = {
    create?: XOR<MateriaCreateWithoutCursoInput, MateriaUncheckedCreateWithoutCursoInput> | MateriaCreateWithoutCursoInput[] | MateriaUncheckedCreateWithoutCursoInput[]
    connectOrCreate?: MateriaCreateOrConnectWithoutCursoInput | MateriaCreateOrConnectWithoutCursoInput[]
    createMany?: MateriaCreateManyCursoInputEnvelope
    connect?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
  }

  export type MateriaUncheckedCreateNestedManyWithoutCursoInput = {
    create?: XOR<MateriaCreateWithoutCursoInput, MateriaUncheckedCreateWithoutCursoInput> | MateriaCreateWithoutCursoInput[] | MateriaUncheckedCreateWithoutCursoInput[]
    connectOrCreate?: MateriaCreateOrConnectWithoutCursoInput | MateriaCreateOrConnectWithoutCursoInput[]
    createMany?: MateriaCreateManyCursoInputEnvelope
    connect?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
  }

  export type MateriaUpdateManyWithoutCursoNestedInput = {
    create?: XOR<MateriaCreateWithoutCursoInput, MateriaUncheckedCreateWithoutCursoInput> | MateriaCreateWithoutCursoInput[] | MateriaUncheckedCreateWithoutCursoInput[]
    connectOrCreate?: MateriaCreateOrConnectWithoutCursoInput | MateriaCreateOrConnectWithoutCursoInput[]
    upsert?: MateriaUpsertWithWhereUniqueWithoutCursoInput | MateriaUpsertWithWhereUniqueWithoutCursoInput[]
    createMany?: MateriaCreateManyCursoInputEnvelope
    set?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
    disconnect?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
    delete?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
    connect?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
    update?: MateriaUpdateWithWhereUniqueWithoutCursoInput | MateriaUpdateWithWhereUniqueWithoutCursoInput[]
    updateMany?: MateriaUpdateManyWithWhereWithoutCursoInput | MateriaUpdateManyWithWhereWithoutCursoInput[]
    deleteMany?: MateriaScalarWhereInput | MateriaScalarWhereInput[]
  }

  export type MateriaUncheckedUpdateManyWithoutCursoNestedInput = {
    create?: XOR<MateriaCreateWithoutCursoInput, MateriaUncheckedCreateWithoutCursoInput> | MateriaCreateWithoutCursoInput[] | MateriaUncheckedCreateWithoutCursoInput[]
    connectOrCreate?: MateriaCreateOrConnectWithoutCursoInput | MateriaCreateOrConnectWithoutCursoInput[]
    upsert?: MateriaUpsertWithWhereUniqueWithoutCursoInput | MateriaUpsertWithWhereUniqueWithoutCursoInput[]
    createMany?: MateriaCreateManyCursoInputEnvelope
    set?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
    disconnect?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
    delete?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
    connect?: MateriaWhereUniqueInput | MateriaWhereUniqueInput[]
    update?: MateriaUpdateWithWhereUniqueWithoutCursoInput | MateriaUpdateWithWhereUniqueWithoutCursoInput[]
    updateMany?: MateriaUpdateManyWithWhereWithoutCursoInput | MateriaUpdateManyWithWhereWithoutCursoInput[]
    deleteMany?: MateriaScalarWhereInput | MateriaScalarWhereInput[]
  }

  export type MateriaCreateNestedOneWithoutInstanciasInput = {
    create?: XOR<MateriaCreateWithoutInstanciasInput, MateriaUncheckedCreateWithoutInstanciasInput>
    connectOrCreate?: MateriaCreateOrConnectWithoutInstanciasInput
    connect?: MateriaWhereUniqueInput
  }

  export type HorarioCreateNestedManyWithoutInstanciasInput = {
    create?: XOR<HorarioCreateWithoutInstanciasInput, HorarioUncheckedCreateWithoutInstanciasInput> | HorarioCreateWithoutInstanciasInput[] | HorarioUncheckedCreateWithoutInstanciasInput[]
    connectOrCreate?: HorarioCreateOrConnectWithoutInstanciasInput | HorarioCreateOrConnectWithoutInstanciasInput[]
    connect?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
  }

  export type HorarioUncheckedCreateNestedManyWithoutInstanciasInput = {
    create?: XOR<HorarioCreateWithoutInstanciasInput, HorarioUncheckedCreateWithoutInstanciasInput> | HorarioCreateWithoutInstanciasInput[] | HorarioUncheckedCreateWithoutInstanciasInput[]
    connectOrCreate?: HorarioCreateOrConnectWithoutInstanciasInput | HorarioCreateOrConnectWithoutInstanciasInput[]
    connect?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type MateriaUpdateOneRequiredWithoutInstanciasNestedInput = {
    create?: XOR<MateriaCreateWithoutInstanciasInput, MateriaUncheckedCreateWithoutInstanciasInput>
    connectOrCreate?: MateriaCreateOrConnectWithoutInstanciasInput
    upsert?: MateriaUpsertWithoutInstanciasInput
    connect?: MateriaWhereUniqueInput
    update?: XOR<XOR<MateriaUpdateToOneWithWhereWithoutInstanciasInput, MateriaUpdateWithoutInstanciasInput>, MateriaUncheckedUpdateWithoutInstanciasInput>
  }

  export type HorarioUpdateManyWithoutInstanciasNestedInput = {
    create?: XOR<HorarioCreateWithoutInstanciasInput, HorarioUncheckedCreateWithoutInstanciasInput> | HorarioCreateWithoutInstanciasInput[] | HorarioUncheckedCreateWithoutInstanciasInput[]
    connectOrCreate?: HorarioCreateOrConnectWithoutInstanciasInput | HorarioCreateOrConnectWithoutInstanciasInput[]
    upsert?: HorarioUpsertWithWhereUniqueWithoutInstanciasInput | HorarioUpsertWithWhereUniqueWithoutInstanciasInput[]
    set?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
    disconnect?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
    delete?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
    connect?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
    update?: HorarioUpdateWithWhereUniqueWithoutInstanciasInput | HorarioUpdateWithWhereUniqueWithoutInstanciasInput[]
    updateMany?: HorarioUpdateManyWithWhereWithoutInstanciasInput | HorarioUpdateManyWithWhereWithoutInstanciasInput[]
    deleteMany?: HorarioScalarWhereInput | HorarioScalarWhereInput[]
  }

  export type HorarioUncheckedUpdateManyWithoutInstanciasNestedInput = {
    create?: XOR<HorarioCreateWithoutInstanciasInput, HorarioUncheckedCreateWithoutInstanciasInput> | HorarioCreateWithoutInstanciasInput[] | HorarioUncheckedCreateWithoutInstanciasInput[]
    connectOrCreate?: HorarioCreateOrConnectWithoutInstanciasInput | HorarioCreateOrConnectWithoutInstanciasInput[]
    upsert?: HorarioUpsertWithWhereUniqueWithoutInstanciasInput | HorarioUpsertWithWhereUniqueWithoutInstanciasInput[]
    set?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
    disconnect?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
    delete?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
    connect?: HorarioWhereUniqueInput | HorarioWhereUniqueInput[]
    update?: HorarioUpdateWithWhereUniqueWithoutInstanciasInput | HorarioUpdateWithWhereUniqueWithoutInstanciasInput[]
    updateMany?: HorarioUpdateManyWithWhereWithoutInstanciasInput | HorarioUpdateManyWithWhereWithoutInstanciasInput[]
    deleteMany?: HorarioScalarWhereInput | HorarioScalarWhereInput[]
  }

  export type InstanciaCreateNestedManyWithoutHorariosInput = {
    create?: XOR<InstanciaCreateWithoutHorariosInput, InstanciaUncheckedCreateWithoutHorariosInput> | InstanciaCreateWithoutHorariosInput[] | InstanciaUncheckedCreateWithoutHorariosInput[]
    connectOrCreate?: InstanciaCreateOrConnectWithoutHorariosInput | InstanciaCreateOrConnectWithoutHorariosInput[]
    connect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
  }

  export type InstanciaUncheckedCreateNestedManyWithoutHorariosInput = {
    create?: XOR<InstanciaCreateWithoutHorariosInput, InstanciaUncheckedCreateWithoutHorariosInput> | InstanciaCreateWithoutHorariosInput[] | InstanciaUncheckedCreateWithoutHorariosInput[]
    connectOrCreate?: InstanciaCreateOrConnectWithoutHorariosInput | InstanciaCreateOrConnectWithoutHorariosInput[]
    connect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
  }

  export type InstanciaUpdateManyWithoutHorariosNestedInput = {
    create?: XOR<InstanciaCreateWithoutHorariosInput, InstanciaUncheckedCreateWithoutHorariosInput> | InstanciaCreateWithoutHorariosInput[] | InstanciaUncheckedCreateWithoutHorariosInput[]
    connectOrCreate?: InstanciaCreateOrConnectWithoutHorariosInput | InstanciaCreateOrConnectWithoutHorariosInput[]
    upsert?: InstanciaUpsertWithWhereUniqueWithoutHorariosInput | InstanciaUpsertWithWhereUniqueWithoutHorariosInput[]
    set?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    disconnect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    delete?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    connect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    update?: InstanciaUpdateWithWhereUniqueWithoutHorariosInput | InstanciaUpdateWithWhereUniqueWithoutHorariosInput[]
    updateMany?: InstanciaUpdateManyWithWhereWithoutHorariosInput | InstanciaUpdateManyWithWhereWithoutHorariosInput[]
    deleteMany?: InstanciaScalarWhereInput | InstanciaScalarWhereInput[]
  }

  export type InstanciaUncheckedUpdateManyWithoutHorariosNestedInput = {
    create?: XOR<InstanciaCreateWithoutHorariosInput, InstanciaUncheckedCreateWithoutHorariosInput> | InstanciaCreateWithoutHorariosInput[] | InstanciaUncheckedCreateWithoutHorariosInput[]
    connectOrCreate?: InstanciaCreateOrConnectWithoutHorariosInput | InstanciaCreateOrConnectWithoutHorariosInput[]
    upsert?: InstanciaUpsertWithWhereUniqueWithoutHorariosInput | InstanciaUpsertWithWhereUniqueWithoutHorariosInput[]
    set?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    disconnect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    delete?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    connect?: InstanciaWhereUniqueInput | InstanciaWhereUniqueInput[]
    update?: InstanciaUpdateWithWhereUniqueWithoutHorariosInput | InstanciaUpdateWithWhereUniqueWithoutHorariosInput[]
    updateMany?: InstanciaUpdateManyWithWhereWithoutHorariosInput | InstanciaUpdateManyWithWhereWithoutHorariosInput[]
    deleteMany?: InstanciaScalarWhereInput | InstanciaScalarWhereInput[]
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

  export type EquivalenteCreateWithoutMateriaBaseInput = {
    materiaEquivalente: MateriaCreateNestedOneWithoutIquivalentesDeInput
  }

  export type EquivalenteUncheckedCreateWithoutMateriaBaseInput = {
    materiaEquivalenteId: number
  }

  export type EquivalenteCreateOrConnectWithoutMateriaBaseInput = {
    where: EquivalenteWhereUniqueInput
    create: XOR<EquivalenteCreateWithoutMateriaBaseInput, EquivalenteUncheckedCreateWithoutMateriaBaseInput>
  }

  export type EquivalenteCreateManyMateriaBaseInputEnvelope = {
    data: EquivalenteCreateManyMateriaBaseInput | EquivalenteCreateManyMateriaBaseInput[]
    skipDuplicates?: boolean
  }

  export type EquivalenteCreateWithoutMateriaEquivalenteInput = {
    materiaBase: MateriaCreateNestedOneWithoutEquivalentesInput
  }

  export type EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput = {
    materiaBaseId: number
  }

  export type EquivalenteCreateOrConnectWithoutMateriaEquivalenteInput = {
    where: EquivalenteWhereUniqueInput
    create: XOR<EquivalenteCreateWithoutMateriaEquivalenteInput, EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput>
  }

  export type EquivalenteCreateManyMateriaEquivalenteInputEnvelope = {
    data: EquivalenteCreateManyMateriaEquivalenteInput | EquivalenteCreateManyMateriaEquivalenteInput[]
    skipDuplicates?: boolean
  }

  export type InstanciaCreateWithoutMateriaInput = {
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre?: number | null
    vagasRestantes: number
    vagasOfertadas: number
    horarios?: HorarioCreateNestedManyWithoutInstanciasInput
  }

  export type InstanciaUncheckedCreateWithoutMateriaInput = {
    id?: number
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre?: number | null
    vagasRestantes: number
    vagasOfertadas: number
    horarios?: HorarioUncheckedCreateNestedManyWithoutInstanciasInput
  }

  export type InstanciaCreateOrConnectWithoutMateriaInput = {
    where: InstanciaWhereUniqueInput
    create: XOR<InstanciaCreateWithoutMateriaInput, InstanciaUncheckedCreateWithoutMateriaInput>
  }

  export type InstanciaCreateManyMateriaInputEnvelope = {
    data: InstanciaCreateManyMateriaInput | InstanciaCreateManyMateriaInput[]
    skipDuplicates?: boolean
  }

  export type CursoCreateWithoutMateriasInput = {
    nome: string
    campus: string
    codigo: string
  }

  export type CursoUncheckedCreateWithoutMateriasInput = {
    nome: string
    campus: string
    codigo: string
  }

  export type CursoCreateOrConnectWithoutMateriasInput = {
    where: CursoWhereUniqueInput
    create: XOR<CursoCreateWithoutMateriasInput, CursoUncheckedCreateWithoutMateriasInput>
  }

  export type EquivalenteUpsertWithWhereUniqueWithoutMateriaBaseInput = {
    where: EquivalenteWhereUniqueInput
    update: XOR<EquivalenteUpdateWithoutMateriaBaseInput, EquivalenteUncheckedUpdateWithoutMateriaBaseInput>
    create: XOR<EquivalenteCreateWithoutMateriaBaseInput, EquivalenteUncheckedCreateWithoutMateriaBaseInput>
  }

  export type EquivalenteUpdateWithWhereUniqueWithoutMateriaBaseInput = {
    where: EquivalenteWhereUniqueInput
    data: XOR<EquivalenteUpdateWithoutMateriaBaseInput, EquivalenteUncheckedUpdateWithoutMateriaBaseInput>
  }

  export type EquivalenteUpdateManyWithWhereWithoutMateriaBaseInput = {
    where: EquivalenteScalarWhereInput
    data: XOR<EquivalenteUpdateManyMutationInput, EquivalenteUncheckedUpdateManyWithoutMateriaBaseInput>
  }

  export type EquivalenteScalarWhereInput = {
    AND?: EquivalenteScalarWhereInput | EquivalenteScalarWhereInput[]
    OR?: EquivalenteScalarWhereInput[]
    NOT?: EquivalenteScalarWhereInput | EquivalenteScalarWhereInput[]
    materiaBaseId?: IntFilter<"Equivalente"> | number
    materiaEquivalenteId?: IntFilter<"Equivalente"> | number
  }

  export type EquivalenteUpsertWithWhereUniqueWithoutMateriaEquivalenteInput = {
    where: EquivalenteWhereUniqueInput
    update: XOR<EquivalenteUpdateWithoutMateriaEquivalenteInput, EquivalenteUncheckedUpdateWithoutMateriaEquivalenteInput>
    create: XOR<EquivalenteCreateWithoutMateriaEquivalenteInput, EquivalenteUncheckedCreateWithoutMateriaEquivalenteInput>
  }

  export type EquivalenteUpdateWithWhereUniqueWithoutMateriaEquivalenteInput = {
    where: EquivalenteWhereUniqueInput
    data: XOR<EquivalenteUpdateWithoutMateriaEquivalenteInput, EquivalenteUncheckedUpdateWithoutMateriaEquivalenteInput>
  }

  export type EquivalenteUpdateManyWithWhereWithoutMateriaEquivalenteInput = {
    where: EquivalenteScalarWhereInput
    data: XOR<EquivalenteUpdateManyMutationInput, EquivalenteUncheckedUpdateManyWithoutMateriaEquivalenteInput>
  }

  export type InstanciaUpsertWithWhereUniqueWithoutMateriaInput = {
    where: InstanciaWhereUniqueInput
    update: XOR<InstanciaUpdateWithoutMateriaInput, InstanciaUncheckedUpdateWithoutMateriaInput>
    create: XOR<InstanciaCreateWithoutMateriaInput, InstanciaUncheckedCreateWithoutMateriaInput>
  }

  export type InstanciaUpdateWithWhereUniqueWithoutMateriaInput = {
    where: InstanciaWhereUniqueInput
    data: XOR<InstanciaUpdateWithoutMateriaInput, InstanciaUncheckedUpdateWithoutMateriaInput>
  }

  export type InstanciaUpdateManyWithWhereWithoutMateriaInput = {
    where: InstanciaScalarWhereInput
    data: XOR<InstanciaUpdateManyMutationInput, InstanciaUncheckedUpdateManyWithoutMateriaInput>
  }

  export type InstanciaScalarWhereInput = {
    AND?: InstanciaScalarWhereInput | InstanciaScalarWhereInput[]
    OR?: InstanciaScalarWhereInput[]
    NOT?: InstanciaScalarWhereInput | InstanciaScalarWhereInput[]
    id?: IntFilter<"Instancia"> | number
    periodo?: StringFilter<"Instancia"> | string
    turma?: StringFilter<"Instancia"> | string
    professor?: StringFilter<"Instancia"> | string
    salas?: StringFilter<"Instancia"> | string
    semestre?: IntNullableFilter<"Instancia"> | number | null
    vagasRestantes?: IntFilter<"Instancia"> | number
    vagasOfertadas?: IntFilter<"Instancia"> | number
    materiaId?: IntFilter<"Instancia"> | number
  }

  export type CursoUpsertWithoutMateriasInput = {
    update: XOR<CursoUpdateWithoutMateriasInput, CursoUncheckedUpdateWithoutMateriasInput>
    create: XOR<CursoCreateWithoutMateriasInput, CursoUncheckedCreateWithoutMateriasInput>
    where?: CursoWhereInput
  }

  export type CursoUpdateToOneWithWhereWithoutMateriasInput = {
    where?: CursoWhereInput
    data: XOR<CursoUpdateWithoutMateriasInput, CursoUncheckedUpdateWithoutMateriasInput>
  }

  export type CursoUpdateWithoutMateriasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
  }

  export type CursoUncheckedUpdateWithoutMateriasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    campus?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
  }

  export type MateriaCreateWithoutEquivalentesInput = {
    nome: string
    codigo: string
    estrutura: string
    iquivalentesDe?: EquivalenteCreateNestedManyWithoutMateriaEquivalenteInput
    instancias?: InstanciaCreateNestedManyWithoutMateriaInput
    curso: CursoCreateNestedOneWithoutMateriasInput
  }

  export type MateriaUncheckedCreateWithoutEquivalentesInput = {
    id?: number
    nome: string
    codigo: string
    estrutura: string
    cursoCodigo: string
    iquivalentesDe?: EquivalenteUncheckedCreateNestedManyWithoutMateriaEquivalenteInput
    instancias?: InstanciaUncheckedCreateNestedManyWithoutMateriaInput
  }

  export type MateriaCreateOrConnectWithoutEquivalentesInput = {
    where: MateriaWhereUniqueInput
    create: XOR<MateriaCreateWithoutEquivalentesInput, MateriaUncheckedCreateWithoutEquivalentesInput>
  }

  export type MateriaCreateWithoutIquivalentesDeInput = {
    nome: string
    codigo: string
    estrutura: string
    equivalentes?: EquivalenteCreateNestedManyWithoutMateriaBaseInput
    instancias?: InstanciaCreateNestedManyWithoutMateriaInput
    curso: CursoCreateNestedOneWithoutMateriasInput
  }

  export type MateriaUncheckedCreateWithoutIquivalentesDeInput = {
    id?: number
    nome: string
    codigo: string
    estrutura: string
    cursoCodigo: string
    equivalentes?: EquivalenteUncheckedCreateNestedManyWithoutMateriaBaseInput
    instancias?: InstanciaUncheckedCreateNestedManyWithoutMateriaInput
  }

  export type MateriaCreateOrConnectWithoutIquivalentesDeInput = {
    where: MateriaWhereUniqueInput
    create: XOR<MateriaCreateWithoutIquivalentesDeInput, MateriaUncheckedCreateWithoutIquivalentesDeInput>
  }

  export type MateriaUpsertWithoutEquivalentesInput = {
    update: XOR<MateriaUpdateWithoutEquivalentesInput, MateriaUncheckedUpdateWithoutEquivalentesInput>
    create: XOR<MateriaCreateWithoutEquivalentesInput, MateriaUncheckedCreateWithoutEquivalentesInput>
    where?: MateriaWhereInput
  }

  export type MateriaUpdateToOneWithWhereWithoutEquivalentesInput = {
    where?: MateriaWhereInput
    data: XOR<MateriaUpdateWithoutEquivalentesInput, MateriaUncheckedUpdateWithoutEquivalentesInput>
  }

  export type MateriaUpdateWithoutEquivalentesInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    iquivalentesDe?: EquivalenteUpdateManyWithoutMateriaEquivalenteNestedInput
    instancias?: InstanciaUpdateManyWithoutMateriaNestedInput
    curso?: CursoUpdateOneRequiredWithoutMateriasNestedInput
  }

  export type MateriaUncheckedUpdateWithoutEquivalentesInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    cursoCodigo?: StringFieldUpdateOperationsInput | string
    iquivalentesDe?: EquivalenteUncheckedUpdateManyWithoutMateriaEquivalenteNestedInput
    instancias?: InstanciaUncheckedUpdateManyWithoutMateriaNestedInput
  }

  export type MateriaUpsertWithoutIquivalentesDeInput = {
    update: XOR<MateriaUpdateWithoutIquivalentesDeInput, MateriaUncheckedUpdateWithoutIquivalentesDeInput>
    create: XOR<MateriaCreateWithoutIquivalentesDeInput, MateriaUncheckedCreateWithoutIquivalentesDeInput>
    where?: MateriaWhereInput
  }

  export type MateriaUpdateToOneWithWhereWithoutIquivalentesDeInput = {
    where?: MateriaWhereInput
    data: XOR<MateriaUpdateWithoutIquivalentesDeInput, MateriaUncheckedUpdateWithoutIquivalentesDeInput>
  }

  export type MateriaUpdateWithoutIquivalentesDeInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    equivalentes?: EquivalenteUpdateManyWithoutMateriaBaseNestedInput
    instancias?: InstanciaUpdateManyWithoutMateriaNestedInput
    curso?: CursoUpdateOneRequiredWithoutMateriasNestedInput
  }

  export type MateriaUncheckedUpdateWithoutIquivalentesDeInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    cursoCodigo?: StringFieldUpdateOperationsInput | string
    equivalentes?: EquivalenteUncheckedUpdateManyWithoutMateriaBaseNestedInput
    instancias?: InstanciaUncheckedUpdateManyWithoutMateriaNestedInput
  }

  export type MateriaCreateWithoutCursoInput = {
    nome: string
    codigo: string
    estrutura: string
    equivalentes?: EquivalenteCreateNestedManyWithoutMateriaBaseInput
    iquivalentesDe?: EquivalenteCreateNestedManyWithoutMateriaEquivalenteInput
    instancias?: InstanciaCreateNestedManyWithoutMateriaInput
  }

  export type MateriaUncheckedCreateWithoutCursoInput = {
    id?: number
    nome: string
    codigo: string
    estrutura: string
    equivalentes?: EquivalenteUncheckedCreateNestedManyWithoutMateriaBaseInput
    iquivalentesDe?: EquivalenteUncheckedCreateNestedManyWithoutMateriaEquivalenteInput
    instancias?: InstanciaUncheckedCreateNestedManyWithoutMateriaInput
  }

  export type MateriaCreateOrConnectWithoutCursoInput = {
    where: MateriaWhereUniqueInput
    create: XOR<MateriaCreateWithoutCursoInput, MateriaUncheckedCreateWithoutCursoInput>
  }

  export type MateriaCreateManyCursoInputEnvelope = {
    data: MateriaCreateManyCursoInput | MateriaCreateManyCursoInput[]
    skipDuplicates?: boolean
  }

  export type MateriaUpsertWithWhereUniqueWithoutCursoInput = {
    where: MateriaWhereUniqueInput
    update: XOR<MateriaUpdateWithoutCursoInput, MateriaUncheckedUpdateWithoutCursoInput>
    create: XOR<MateriaCreateWithoutCursoInput, MateriaUncheckedCreateWithoutCursoInput>
  }

  export type MateriaUpdateWithWhereUniqueWithoutCursoInput = {
    where: MateriaWhereUniqueInput
    data: XOR<MateriaUpdateWithoutCursoInput, MateriaUncheckedUpdateWithoutCursoInput>
  }

  export type MateriaUpdateManyWithWhereWithoutCursoInput = {
    where: MateriaScalarWhereInput
    data: XOR<MateriaUpdateManyMutationInput, MateriaUncheckedUpdateManyWithoutCursoInput>
  }

  export type MateriaScalarWhereInput = {
    AND?: MateriaScalarWhereInput | MateriaScalarWhereInput[]
    OR?: MateriaScalarWhereInput[]
    NOT?: MateriaScalarWhereInput | MateriaScalarWhereInput[]
    id?: IntFilter<"Materia"> | number
    nome?: StringFilter<"Materia"> | string
    codigo?: StringFilter<"Materia"> | string
    estrutura?: StringFilter<"Materia"> | string
    cursoCodigo?: StringFilter<"Materia"> | string
  }

  export type MateriaCreateWithoutInstanciasInput = {
    nome: string
    codigo: string
    estrutura: string
    equivalentes?: EquivalenteCreateNestedManyWithoutMateriaBaseInput
    iquivalentesDe?: EquivalenteCreateNestedManyWithoutMateriaEquivalenteInput
    curso: CursoCreateNestedOneWithoutMateriasInput
  }

  export type MateriaUncheckedCreateWithoutInstanciasInput = {
    id?: number
    nome: string
    codigo: string
    estrutura: string
    cursoCodigo: string
    equivalentes?: EquivalenteUncheckedCreateNestedManyWithoutMateriaBaseInput
    iquivalentesDe?: EquivalenteUncheckedCreateNestedManyWithoutMateriaEquivalenteInput
  }

  export type MateriaCreateOrConnectWithoutInstanciasInput = {
    where: MateriaWhereUniqueInput
    create: XOR<MateriaCreateWithoutInstanciasInput, MateriaUncheckedCreateWithoutInstanciasInput>
  }

  export type HorarioCreateWithoutInstanciasInput = {
    diaDaSemana: string
    inicio: string
    fim: string
  }

  export type HorarioUncheckedCreateWithoutInstanciasInput = {
    id?: number
    diaDaSemana: string
    inicio: string
    fim: string
  }

  export type HorarioCreateOrConnectWithoutInstanciasInput = {
    where: HorarioWhereUniqueInput
    create: XOR<HorarioCreateWithoutInstanciasInput, HorarioUncheckedCreateWithoutInstanciasInput>
  }

  export type MateriaUpsertWithoutInstanciasInput = {
    update: XOR<MateriaUpdateWithoutInstanciasInput, MateriaUncheckedUpdateWithoutInstanciasInput>
    create: XOR<MateriaCreateWithoutInstanciasInput, MateriaUncheckedCreateWithoutInstanciasInput>
    where?: MateriaWhereInput
  }

  export type MateriaUpdateToOneWithWhereWithoutInstanciasInput = {
    where?: MateriaWhereInput
    data: XOR<MateriaUpdateWithoutInstanciasInput, MateriaUncheckedUpdateWithoutInstanciasInput>
  }

  export type MateriaUpdateWithoutInstanciasInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    equivalentes?: EquivalenteUpdateManyWithoutMateriaBaseNestedInput
    iquivalentesDe?: EquivalenteUpdateManyWithoutMateriaEquivalenteNestedInput
    curso?: CursoUpdateOneRequiredWithoutMateriasNestedInput
  }

  export type MateriaUncheckedUpdateWithoutInstanciasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    cursoCodigo?: StringFieldUpdateOperationsInput | string
    equivalentes?: EquivalenteUncheckedUpdateManyWithoutMateriaBaseNestedInput
    iquivalentesDe?: EquivalenteUncheckedUpdateManyWithoutMateriaEquivalenteNestedInput
  }

  export type HorarioUpsertWithWhereUniqueWithoutInstanciasInput = {
    where: HorarioWhereUniqueInput
    update: XOR<HorarioUpdateWithoutInstanciasInput, HorarioUncheckedUpdateWithoutInstanciasInput>
    create: XOR<HorarioCreateWithoutInstanciasInput, HorarioUncheckedCreateWithoutInstanciasInput>
  }

  export type HorarioUpdateWithWhereUniqueWithoutInstanciasInput = {
    where: HorarioWhereUniqueInput
    data: XOR<HorarioUpdateWithoutInstanciasInput, HorarioUncheckedUpdateWithoutInstanciasInput>
  }

  export type HorarioUpdateManyWithWhereWithoutInstanciasInput = {
    where: HorarioScalarWhereInput
    data: XOR<HorarioUpdateManyMutationInput, HorarioUncheckedUpdateManyWithoutInstanciasInput>
  }

  export type HorarioScalarWhereInput = {
    AND?: HorarioScalarWhereInput | HorarioScalarWhereInput[]
    OR?: HorarioScalarWhereInput[]
    NOT?: HorarioScalarWhereInput | HorarioScalarWhereInput[]
    id?: IntFilter<"Horario"> | number
    diaDaSemana?: StringFilter<"Horario"> | string
    inicio?: StringFilter<"Horario"> | string
    fim?: StringFilter<"Horario"> | string
  }

  export type InstanciaCreateWithoutHorariosInput = {
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre?: number | null
    vagasRestantes: number
    vagasOfertadas: number
    materia: MateriaCreateNestedOneWithoutInstanciasInput
  }

  export type InstanciaUncheckedCreateWithoutHorariosInput = {
    id?: number
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre?: number | null
    vagasRestantes: number
    vagasOfertadas: number
    materiaId: number
  }

  export type InstanciaCreateOrConnectWithoutHorariosInput = {
    where: InstanciaWhereUniqueInput
    create: XOR<InstanciaCreateWithoutHorariosInput, InstanciaUncheckedCreateWithoutHorariosInput>
  }

  export type InstanciaUpsertWithWhereUniqueWithoutHorariosInput = {
    where: InstanciaWhereUniqueInput
    update: XOR<InstanciaUpdateWithoutHorariosInput, InstanciaUncheckedUpdateWithoutHorariosInput>
    create: XOR<InstanciaCreateWithoutHorariosInput, InstanciaUncheckedCreateWithoutHorariosInput>
  }

  export type InstanciaUpdateWithWhereUniqueWithoutHorariosInput = {
    where: InstanciaWhereUniqueInput
    data: XOR<InstanciaUpdateWithoutHorariosInput, InstanciaUncheckedUpdateWithoutHorariosInput>
  }

  export type InstanciaUpdateManyWithWhereWithoutHorariosInput = {
    where: InstanciaScalarWhereInput
    data: XOR<InstanciaUpdateManyMutationInput, InstanciaUncheckedUpdateManyWithoutHorariosInput>
  }

  export type EquivalenteCreateManyMateriaBaseInput = {
    materiaEquivalenteId: number
  }

  export type EquivalenteCreateManyMateriaEquivalenteInput = {
    materiaBaseId: number
  }

  export type InstanciaCreateManyMateriaInput = {
    id?: number
    periodo: string
    turma: string
    professor: string
    salas: string
    semestre?: number | null
    vagasRestantes: number
    vagasOfertadas: number
  }

  export type EquivalenteUpdateWithoutMateriaBaseInput = {
    materiaEquivalente?: MateriaUpdateOneRequiredWithoutIquivalentesDeNestedInput
  }

  export type EquivalenteUncheckedUpdateWithoutMateriaBaseInput = {
    materiaEquivalenteId?: IntFieldUpdateOperationsInput | number
  }

  export type EquivalenteUncheckedUpdateManyWithoutMateriaBaseInput = {
    materiaEquivalenteId?: IntFieldUpdateOperationsInput | number
  }

  export type EquivalenteUpdateWithoutMateriaEquivalenteInput = {
    materiaBase?: MateriaUpdateOneRequiredWithoutEquivalentesNestedInput
  }

  export type EquivalenteUncheckedUpdateWithoutMateriaEquivalenteInput = {
    materiaBaseId?: IntFieldUpdateOperationsInput | number
  }

  export type EquivalenteUncheckedUpdateManyWithoutMateriaEquivalenteInput = {
    materiaBaseId?: IntFieldUpdateOperationsInput | number
  }

  export type InstanciaUpdateWithoutMateriaInput = {
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
    horarios?: HorarioUpdateManyWithoutInstanciasNestedInput
  }

  export type InstanciaUncheckedUpdateWithoutMateriaInput = {
    id?: IntFieldUpdateOperationsInput | number
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
    horarios?: HorarioUncheckedUpdateManyWithoutInstanciasNestedInput
  }

  export type InstanciaUncheckedUpdateManyWithoutMateriaInput = {
    id?: IntFieldUpdateOperationsInput | number
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
  }

  export type MateriaCreateManyCursoInput = {
    id?: number
    nome: string
    codigo: string
    estrutura: string
  }

  export type MateriaUpdateWithoutCursoInput = {
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    equivalentes?: EquivalenteUpdateManyWithoutMateriaBaseNestedInput
    iquivalentesDe?: EquivalenteUpdateManyWithoutMateriaEquivalenteNestedInput
    instancias?: InstanciaUpdateManyWithoutMateriaNestedInput
  }

  export type MateriaUncheckedUpdateWithoutCursoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
    equivalentes?: EquivalenteUncheckedUpdateManyWithoutMateriaBaseNestedInput
    iquivalentesDe?: EquivalenteUncheckedUpdateManyWithoutMateriaEquivalenteNestedInput
    instancias?: InstanciaUncheckedUpdateManyWithoutMateriaNestedInput
  }

  export type MateriaUncheckedUpdateManyWithoutCursoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nome?: StringFieldUpdateOperationsInput | string
    codigo?: StringFieldUpdateOperationsInput | string
    estrutura?: StringFieldUpdateOperationsInput | string
  }

  export type HorarioUpdateWithoutInstanciasInput = {
    diaDaSemana?: StringFieldUpdateOperationsInput | string
    inicio?: StringFieldUpdateOperationsInput | string
    fim?: StringFieldUpdateOperationsInput | string
  }

  export type HorarioUncheckedUpdateWithoutInstanciasInput = {
    id?: IntFieldUpdateOperationsInput | number
    diaDaSemana?: StringFieldUpdateOperationsInput | string
    inicio?: StringFieldUpdateOperationsInput | string
    fim?: StringFieldUpdateOperationsInput | string
  }

  export type HorarioUncheckedUpdateManyWithoutInstanciasInput = {
    id?: IntFieldUpdateOperationsInput | number
    diaDaSemana?: StringFieldUpdateOperationsInput | string
    inicio?: StringFieldUpdateOperationsInput | string
    fim?: StringFieldUpdateOperationsInput | string
  }

  export type InstanciaUpdateWithoutHorariosInput = {
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
    materia?: MateriaUpdateOneRequiredWithoutInstanciasNestedInput
  }

  export type InstanciaUncheckedUpdateWithoutHorariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
    materiaId?: IntFieldUpdateOperationsInput | number
  }

  export type InstanciaUncheckedUpdateManyWithoutHorariosInput = {
    id?: IntFieldUpdateOperationsInput | number
    periodo?: StringFieldUpdateOperationsInput | string
    turma?: StringFieldUpdateOperationsInput | string
    professor?: StringFieldUpdateOperationsInput | string
    salas?: StringFieldUpdateOperationsInput | string
    semestre?: NullableIntFieldUpdateOperationsInput | number | null
    vagasRestantes?: IntFieldUpdateOperationsInput | number
    vagasOfertadas?: IntFieldUpdateOperationsInput | number
    materiaId?: IntFieldUpdateOperationsInput | number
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