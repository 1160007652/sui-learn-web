/*
/// Module: counter
module counter::counter;
*/

// For Move coding conventions, see
// https://docs.sui.io/concepts/sui-move-concepts/conventions


module counter::counter {
    use sui::transfer;
    use sui::object;
    use sui::tx_context;

    /// A shared counter.
    public struct Counter has key {
        id: object::UID,
        owner: address,
        value: u64
    }

    /// Create and share a Counter object.
    public fun create(ctx: &mut tx_context::TxContext) {
        transfer::share_object(Counter {
            id: object::new(ctx),
            owner: tx_context::sender(ctx),
            value: 0
        })
    }

    /// Increment a counter by 1.
    public fun increment(counter: &mut Counter) {
        counter.value = counter.value + 1;
    }

    /// Set value (only runnable by the Counter owner)
    public fun set_value(counter: &mut Counter, value: u64, ctx: &tx_context::TxContext) {
        assert!(counter.owner == tx_context::sender(ctx), 0);
        counter.value = value;
    }
}