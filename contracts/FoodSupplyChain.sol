// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title FoodSupplyChain (simplified)
/// @notice Minimal, academic-friendly traceability contract with no role gating.
/// Anyone can create a batch, attach CIDs, and mark a batch as shipped.
contract FoodSupplyChain {

    enum Status { Created, Shipped, Received, Closed }

    struct Batch {
        string product;
        string origin;
        uint256 quantity;
        string unit;
        string batchId; // human readable id
        uint256 createdAt;
        Status status;
        address farmer;
        string[] cids; // IPFS or other content addresses
        address lastTo; // destination used in ship
    }

    struct CreateBatchInput {
        string product;
        string origin;
        uint256 quantity;
        string unit;
        string batchId;
    }

    // storage
    mapping(bytes32 => Batch) private _batches;
    mapping(address => bytes32[]) private _farmerBatches; // index for convenience

    // events
    event BatchCreated(string batchId, address indexed farmer, uint256 at);
    event BatchCIDAdded(string batchId, string cid);
    event BatchShipped(string batchId, address indexed to, uint256 at);

    constructor() {}

    function _idOf(string memory batchId) internal pure returns (bytes32) {
        return keccak256(bytes(batchId));
    }

    /// @notice Create a new batch (no role checks for simplicity)
    function createBatch(CreateBatchInput calldata input) external {
        require(bytes(input.batchId).length > 0, "batchId required");
        require(bytes(input.product).length > 0, "product required");
        require(bytes(input.unit).length > 0, "unit required");
        require(input.quantity > 0, "qty > 0");

        bytes32 id = _idOf(input.batchId);
        require(_batches[id].createdAt == 0, "batch exists");

        Batch storage b = _batches[id];
        b.product = input.product;
        b.origin = input.origin;
        b.quantity = input.quantity;
        b.unit = input.unit;
        b.batchId = input.batchId;
        b.createdAt = block.timestamp;
        b.status = Status.Created;
        b.farmer = msg.sender;

        _farmerBatches[msg.sender].push(id);
        emit BatchCreated(input.batchId, msg.sender, block.timestamp);
    }

    /// @notice Attach a CID (document, photo, COA) to a batch
    function attachCID(string calldata batchId, string calldata cid) external {
        bytes32 id = _idOf(batchId);
        Batch storage b = _batches[id];
        require(b.createdAt != 0, "not found");
        b.cids.push(cid);
        emit BatchCIDAdded(batchId, cid);
    }

    /// @notice Mark a batch as shipped to a distributor
    function shipBatch(string calldata batchId, address toDistributor) external {
        bytes32 id = _idOf(batchId);
        Batch storage b = _batches[id];
        require(b.createdAt != 0, "not found");
        require(b.status == Status.Created, "bad status");
        b.status = Status.Shipped;
        b.lastTo = toDistributor;
        emit BatchShipped(batchId, toDistributor, block.timestamp);
    }

    // views
    function getBatch(string calldata batchId) external view returns (Batch memory) {
        bytes32 id = _idOf(batchId);
        return _batches[id];
    }

    function listMyBatchIds(address farmer) external view returns (bytes32[] memory) {
        return _farmerBatches[farmer];
    }
}
