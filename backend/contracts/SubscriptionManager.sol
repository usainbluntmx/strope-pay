// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract SubscriptionManager {

    uint256 public subscriptionCount;

    struct Subscription {
        address subscriber;
        address merchant;
        address token;
        uint256 amount;
        uint256 interval;
        uint256 nextPayment;
        bool active;
    }

    mapping(uint256 => Subscription) public subscriptions;

    event SubscriptionCreated(
        uint256 indexed subscriptionId,
        address indexed subscriber,
        address indexed merchant,
        address token,
        uint256 amount,
        uint256 interval
    );

    event PaymentExecuted(
        uint256 indexed subscriptionId,
        uint256 nextPayment
    );

    event SubscriptionCancelled(
        uint256 indexed subscriptionId
    );

    function createSubscription(
        address _merchant,
        address _token,
        uint256 _amount,
        uint256 _interval
    ) external {

        require(_merchant != address(0), "Invalid merchant");
        require(_token != address(0), "Invalid token");
        require(_amount > 0, "Amount must be > 0");
        require(_interval > 0, "Interval must be > 0");

        subscriptionCount++;

        subscriptions[subscriptionCount] = Subscription({
            subscriber: msg.sender,
            merchant: _merchant,
            token: _token,
            amount: _amount,
            interval: _interval,
            nextPayment: block.timestamp + _interval,
            active: true
        });

        emit SubscriptionCreated(
            subscriptionCount,
            msg.sender,
            _merchant,
            _token,
            _amount,
            _interval
        );
    }

    function executePayment(uint256 _subscriptionId) external {

        Subscription storage sub = subscriptions[_subscriptionId];

        require(sub.active, "Inactive subscription");
        require(block.timestamp >= sub.nextPayment, "Too early");

        bool success = IERC20(sub.token).transferFrom(
            sub.subscriber,
            sub.merchant,
            sub.amount
        );

    require(success, "Payment failed");

        sub.nextPayment += sub.interval;

        emit PaymentExecuted(_subscriptionId, sub.nextPayment);
    }

    function cancelSubscription(uint256 _subscriptionId) external {

        Subscription storage sub = subscriptions[_subscriptionId];

        require(msg.sender == sub.subscriber, "Not subscriber");
        require(sub.active, "Already inactive");

        sub.active = false;

        emit SubscriptionCancelled(_subscriptionId);
    }

    function getSubscription(uint256 _subscriptionId)
        external
        view
        returns (Subscription memory)
    {
        return subscriptions[_subscriptionId];
    }
}